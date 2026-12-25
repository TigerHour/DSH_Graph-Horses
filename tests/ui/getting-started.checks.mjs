import assert from 'node:assert/strict';
import { mkdir, realpath } from 'node:fs/promises';
import { resolve } from 'node:path';
import { expect } from '@playwright/test';
import { switchDshLocale } from './locale-switch.checks.mjs';

/** All workspace changes go through the official Remote in a throwaway profile. */
export async function checkWorkspaceEnvironments({ rpc, state, temp, get, check }) {
  const paths = [resolve(temp, 'Primary'), resolve(temp, 'Second', 'Chat')];
  for (const path of paths) await mkdir(path, { recursive: true });
  const [primary, chat] = await Promise.all(paths.map(path => realpath(path)));
  const create = async path => (await rpc('workspace/create', { path })).workspace;
  const a = await create(primary), b = await create(chat);
  const sessionId = (await rpc('session/create', { workspaceId: a.workspaceId })).sessionId;
  const update = folders => rpc('workspace/updateEnvironment', {
    environmentId: a.defaultEnvironmentId, resources: folders.map(path => ({ kind: 'dir', path })),
  });
  const byId = async id => (await state()).projects.find(p => p.id === id);
  const scope = () => get('/digital-workers/api/session-project?sessionId=' + encodeURIComponent(sessionId));
  await update([primary, chat]);
  assert.equal((await byId(a.workspaceId)).rootPath, primary);
  assert.deepEqual(await scope(), { projectId: a.workspaceId });
  await update([chat, primary]);
  assert.deepEqual(await scope(), { projectId: a.workspaceId, standaloneOnly: true });
  assert.notEqual(a.workspaceId, b.workspaceId);
  assert.equal((await byId(a.workspaceId)).rootPath, chat);
  assert.equal((await byId(b.workspaceId)).rootPath, chat);
  await update([primary, chat]);
  assert.deepEqual(await scope(), { projectId: a.workspaceId });
  assert.equal((await byId(b.workspaceId)).rootPath, chat);
  check('official-environment-reorder-keeps-independent-workspace-ids-and-routes-by-main-directory');
}

export async function checkGettingStarted({ page, state, calls, artifacts, check }) {
  const library = page.getByRole('button', { name: 'graph_horses', exact: true });
  const guide = page.locator('.wf-intro-guide');
  const toggle = page.locator('.wf-intro-trigger');
  await expect(library).toBeVisible({ timeout: 20000 });
  const initial = await state(), before = (await calls()).length;
  let reads = 0;
  const observe = request => { if (new URL(request.url()).pathname === '/digital-workers/api/state') ++reads; };
  page.on('request', observe);
  try {
    await library.click();
    await expect(guide).toBeVisible();
    await expect(guide).toContainText(initial.templates.find(t => t.status === 'ready').name);
    await expect(guide.getByRole('button', { name: '复制示例' })).toBeVisible();
    await expect(page.locator('.wf-graph-sections > button')).toHaveCount(3);
    await expect(page.locator('.wf-employee-nav-item').first()).toBeVisible();
    assert.equal(reads, 1, 'a fresh workspace must share the first read with the employee editor');
  } finally { page.off('request', observe); }
  await page.screenshot({ path: resolve(artifacts, 'getting-started-zh.png') });
  // An isolated browser context with clipboard access denied exercises the
  // manual fallback without touching the operator's clipboard.
  await page.context().grantPermissions([], { origin: new URL(page.url()).origin });
  try {
    assert.equal(await page.evaluate(async () => (await navigator.permissions.query({ name: 'clipboard-write' })).state), 'denied');
    await guide.getByRole('button', { name: '复制示例' }).click();
    await expect(guide.getByRole('button', { name: '请手动复制示例' })).toBeVisible();
    assert.equal(await page.evaluate(() => window.getSelection()?.toString()), await guide.locator('.wf-intro-sample > span').textContent());
    check('clipboard-denial-selects-the-sample-for-manual-copy');
  } finally { await page.context().clearPermissions(); }
  await guide.getByRole('button', { name: '在项目中用工作流' }).press('Enter');
  await expect(guide).toContainText(initial.workflowTemplates[0].name);
  await expect(guide.getByRole('button', { name: '在项目中用工作流' })).toHaveAttribute('aria-pressed', 'true');
  await switchDshLocale(page, 'en');
  await expect(toggle).toHaveText('Quick start');
  await expect(guide.getByRole('button', { name: 'Use a project workflow' })).toHaveAttribute('aria-pressed', 'true');
  await expect(guide.getByRole('button', { name: 'Copy example' })).toBeVisible();
  await page.emulateMedia({ colorScheme: 'light' });
  // Collapse the native drawer before capturing the narrow view, then restore it.
  const collapse = page.getByRole('button', { name: 'Collapse sidebar', exact: true });
  await collapse.click();
  await page.setViewportSize({ width: 390, height: 820 });
  await expect(guide.getByRole('button', { name: 'Ask a freelancer in Chat' })).toBeInViewport();
  await expect(guide).toBeVisible();
  assert.ok(await guide.evaluate(el => el.scrollWidth <= el.clientWidth + 1), 'no horizontal guide overflow');
  assert.ok(await page.locator('.wf-employee-editor .wf-module-tabs').evaluate(el => el.scrollWidth <= el.clientWidth + 1),
    'all employee sections fit on a narrow screen');
  await page.screenshot({ path: resolve(artifacts, 'getting-started-en.png'), animations: 'disabled' });
  await guide.getByRole('button', { name: 'Use a project workflow' }).press('Escape');
  await expect(toggle).toBeFocused();
  await expect(guide).toBeHidden();
  await toggle.press('Enter');
  await expect(guide).toBeVisible();
  await page.setViewportSize({ width: 1512, height: 1050 });
  const expand = page.getByRole('button', { name: 'Open sidebar', exact: true });
  if (await expand.isVisible()) await expand.click();
  await expect(library).toBeVisible();
  await page.emulateMedia({ colorScheme: 'dark' });
  await switchDshLocale(page, 'zh');
  await toggle.click();
  const after = await state();
  assert.equal(initial.revision, after.revision);
  assert.equal(after.employees.length, 0);
  assert.equal(after.runs.length, 0);
  assert.equal((await calls()).length, before);
  check('first-visit-single-read-live-bilingual-guide-keyboard-and-narrow-layout-without-writes-or-model-calls');
}
