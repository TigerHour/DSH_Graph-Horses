import { setTimeout as delay } from 'node:timers/promises';

/** Wait for the Playwright process owned by this fixture, including Windows tree teardown. */
export async function closeFixtureBrowser({ page, browser, browserServer }) {
  const bounded = (work, ms) => Promise.race([work, delay(ms, undefined, { ref: false })]);
  if (page) await bounded(page.close({ runBeforeUnload: false }).catch(() => {}), 5000);
  if (browser) await bounded(browser.close().catch(() => {}), 5000);
  if (!browserServer) return;

  const owned = browserServer.process();
  const running = () => owned.exitCode === null && owned.signalCode === null;
  if (running()) {
    const exited = new Promise(resolve => owned.once('exit', resolve));
    await bounded(browserServer.close().catch(() => {}), 5000);
    if (running()) {
      const killing = browserServer.kill().catch(() => {});
      await bounded(exited, 15000);
      if (running()) {
        owned.kill('SIGKILL');
        await bounded(exited, 10000);
      }
      if (running()) throw new Error('The isolated UI browser did not exit after termination');
      await bounded(killing, 2000);
    }
  }
  for (const stream of owned.stdio) stream?.destroy?.();
  owned.unref();
}
