import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { createServer } from 'node:http';
import { setTimeout as delay } from 'node:timers/promises';
import { authenticateWeb, redactWebAuth } from '../integration/web-auth.mjs';

export const listen = server => new Promise((done, reject) => {
  server.once('error', reject);
  server.listen(0, '127.0.0.1', () => done(server.address().port));
});
export const close = server => new Promise(done => server.close(done));

/** Short-lived official Web host for install and cross-version discovery tests. */
export function createMarketHost(installation, home, env) {
  let child, cookie, log, base;
  async function stop() {
    if (!child || child.exitCode !== null || child.signalCode !== null) return;
    const exited = new Promise(done => child.once('exit', done));
    child.kill('SIGTERM');
    await exited;
  }
  async function start() {
    await stop();
    const server = createServer();
    const port = await listen(server);
    await close(server);
    base = `http://127.0.0.1:${port}`;
    log = ''; cookie = undefined;
    child = spawn(process.execPath, [installation.entry, '--profile', 'web', '--port', String(port), '--no-open'],
      { cwd: home, env, stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true });
    for (const stream of [child.stdout, child.stderr]) stream.on('data', chunk => { log = (log + chunk).slice(-40000); });
    for (let attempt = 0; attempt < 600; attempt++) {
      assert.equal(child.exitCode, null, redactWebAuth(log));
      const auth = await authenticateWeb(log, base).catch(() => undefined);
      if (auth) { cookie = auth.cookie; return; }
      await delay(250);
    }
    throw Error('No authenticated Web endpoint. ' + redactWebAuth(log));
  }
  async function rpc(method, args = {}) {
    const response = await fetch(`${base}/api/${method}`, {
      method: 'POST', headers: { Cookie: cookie, Origin: base, 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'client-request', rpcId: randomUUID(), method, payload: { args } }),
      signal: AbortSignal.timeout(600_000),
    });
    const body = await response.text();
    assert.ok(response.ok, method + ' ' + response.status + ' ' + redactWebAuth(body.slice(0, 1200)));
    const { result } = JSON.parse(body);
    assert.ok(result?.ok, method + ' ' + redactWebAuth(body.slice(0, 1200)));
    return result.value;
  }

  async function enableMarket() {
    await start();
    const experimental = '@deepseek-ai/dsh-experimental-plugin-market-bundle';
    const bundles = await rpc('pluginManager/listBundles', { options: { names: [experimental] } });
    assert.equal(bundles[0]?.name, experimental);
    await rpc('pluginManager/setBundleEnabled', { name: experimental, enabled: true });
    await start();
  }

  function stateResponse() {
    return fetch(base + '/digital-workers/api/state', { headers: { Cookie: cookie }, signal: AbortSignal.timeout(30_000) });
  }
  return { start, stop, rpc, enableMarket, stateResponse };
}
