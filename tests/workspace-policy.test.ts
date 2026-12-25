import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtemp, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import type { EnvironmentId, WorkspaceId } from '@deepseek-ai/dsh-workspace';
import { WorkforceStore } from '../src/domain/store.js';
import { conversationWorkflowsEnabled, createProjectSync, directoryAllowsWorkflows, workspaceDirectory } from '../src/harness/workspace-policy.js';

test('only the actual Chat directory disables conversation workflows across platform path spellings', () => {
  for (const path of ['/projects/Chat', '/projects/chat/', '/projects/CHAT///', 'C:\\projects\\Chat\\', '\\\\server\\share\\cHaT', '/projects/Chat/.']) {
    assert.equal(directoryAllowsWorkflows(path), false, path);
  }
});

test('other project directories remain workflow enabled regardless of title or Chat ancestors', () => {
  for (const path of ['/projects/chat-service', '/projects/Chat/project', '/projects/Chat/../project', '/projects/research']) {
    assert.equal(directoryAllowsWorkflows(path), true, path);
  }
});

test('DSH 0.4 routing uses the official mainDirectory for the current environment and ignores titles and secondary folders', () => {
  const workspace = { defaultEnvironmentId: 'env1' as EnvironmentId, title: 'Chat' };
  const folders = [join(tmpdir(), 'project'), join(tmpdir(), 'Chat')];
  const environments = { mainDirectory(id: EnvironmentId) { assert.equal(id, 'env1'); return folders[0]; } };
  assert.equal(conversationWorkflowsEnabled(workspace, environments), true);
  folders.reverse();
  assert.equal(conversationWorkflowsEnabled(workspace, environments), false);
  assert.throws(() => workspaceDirectory(workspace, { mainDirectory: () => 'relative' }), /主目录不可用/);
  assert.throws(() => workspaceDirectory(workspace, { mainDirectory: () => { throw Error('missing environment'); } }), /missing environment/);
});

test('one atomic sync preserves separate workspace IDs when directories coincide, change, disappear and return', async t => {
  const root = await mkdtemp(join(tmpdir(), 'dsh-environments-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const store = await WorkforceStore.open(join(root, 'state.json'));
  const rows = ['a', 'b'].map(id => ({ id: id as WorkspaceId, title: id, defaultEnvironmentId: ('env-' + id) as EnvironmentId }));
  const roots = new Map(rows.map(item => [item.defaultEnvironmentId, root]));
  const registry = { list: () => rows, environments: { mainDirectory: (id: EnvironmentId) => roots.get(id)! } };
  const sync = createProjectSync(store, registry);
  const before = store.revision;
  await Promise.all([sync(), sync(), sync()]);
  assert.equal(store.revision, before + 1);
  assert.deepEqual(store.listProjects().map(item => item.id), ['a', 'b']);
  const original = store.listProjects()[0];
  const employee = await store.createEmployee({ projectId: 'a', templateId: store.snapshot().templates[0].id });
  const old = rows.shift()!;
  const offline = join(root, 'not-mounted');
  roots.set(rows[0].defaultEnvironmentId, offline);
  rows[0].title = 'Renamed';
  await sync();
  assert.deepEqual(store.listProjects()[0], original);
  assert.equal(store.listProjects()[1].rootPath, offline);
  rows.push(old);
  await sync();
  const revision = store.revision;
  await sync();
  assert.equal(store.revision, revision);
  const reopened = await WorkforceStore.open(join(root, 'state.json'));
  assert.deepEqual(reopened.listProjects(), store.listProjects());
  assert.deepEqual(reopened.snapshot().employees.find(e => e.id === employee.id), employee);
  roots.set(old.defaultEnvironmentId, 'relative');
  await assert.rejects(sync, /主目录不可用/);
  assert.equal(store.revision, revision);
});
