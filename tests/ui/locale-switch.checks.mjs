import assert from 'node:assert/strict';
import { expect } from '@playwright/test';

/** Change only the isolated host's language through its native Settings UI.
 * A temporary tab allows an already open native <dialog> in the test page to
 * retain its modal state and unsaved fields. Host settings broadcast the change.
 */
export async function switchDshLocale(page, locale) {
  assert.ok(locale === 'zh' || locale === 'en', 'The UI check supports zh and en');
  const startingUrl = page.url();
  let navigations = 0;
  const observeNavigation = frame => { if (frame === page.mainFrame()) navigations++; };
  page.on('framenavigated', observeNavigation);
  let settingsContext;
  try {
    const browser = page.context().browser();
    assert.ok(browser, 'The native locale check requires a browser-backed page');
    settingsContext = await browser.newContext({ storageState: await page.context().storageState() });
    const settingsPage = await settingsContext.newPage();
    await settingsPage.goto(startingUrl, { waitUntil: 'domcontentloaded' });
    // The account button renders before a fresh tab finishes attaching the profile.
    await expect(settingsPage.getByRole('button', { name: 'graph_horses', exact: true })).toBeVisible({ timeout: 20000 });
    const settings = settingsPage.getByRole('dialog', { name: /^(设置|Settings)$/ });
    const openSettings = async () => {
      await settingsPage.getByRole('button', { name: /^(账号菜单|Account menu)$/ }).click();
      await settingsPage.getByText(/^(设置|Settings)$/, { exact: true }).click();
      await expect(settings).toBeVisible();
      await settings.getByRole('button', { name: /^(通用设置|General)$/ }).click();
    };
    await openSettings();
    const selector = settings.getByRole('button', { name: /^(中文|English)$/ });
    await expect(selector).toBeVisible();
    await selector.click();
    await settingsPage.getByRole('menuitem', { name: locale === 'en' ? 'English' : '中文', exact: true }).click();
    const lang = locale === 'en' ? 'en' : 'zh-CN';
    await expect(settingsPage.locator('html')).toHaveAttribute('lang', lang, { timeout: 15000 });
    await expect(page.locator('html')).toHaveAttribute('lang', lang, { timeout: 15000 });
    // The native Settings popover may close on a locale change. Reopen it to
    // verify the localized label and close button without touching the test tab.
    if (!await settings.isVisible()) await openSettings();
    await expect(settings.getByText(locale === 'en' ? 'Language' : '语言', { exact: true })).toBeVisible();
    await settings.getByRole('button', { name: locale === 'en' ? 'Close' : '关闭', exact: true }).click();
    await expect(settings).toHaveCount(0);
    assert.equal(page.url(), startingUrl, 'Switching native language must retain the original page URL');
    assert.equal(navigations, 0, 'Switching native language must not navigate or reload the original page');
  } finally {
    page.off('framenavigated', observeNavigation);
    await settingsContext?.close();
  }
}
