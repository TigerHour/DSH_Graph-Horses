/**
 * Read-only recommendations from an actual DSH installation. No installs, and
 * no overrides of the exact host check in the plugin's lifecycle suite.
 * node tests/market-compatibility.mjs <manifest> <expected plugin version | none> [index directory | HTTPS base]
 */
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { close, createMarketHost, listen } from './market-host.mjs';

const [manifest, expected, source = 'market'] = process.argv.slice(2);
assert.ok(manifest && expected, 'Supply an official manifest and expected recommendation');
const pkg = JSON.parse(await readFile('package.json', 'utf8'));
const host = JSON.parse(await readFile(manifest, 'utf8'));
assert.equal(host.name, '@deepseek-ai/dsh');
const entry = resolve(dirname(manifest), typeof host.bin === 'string' ? host.bin : host.bin.dsh);
const names = ['index.json', 'npm.json'];
const remote = source.startsWith('https://');
const files = new Map();
if (!remote) for (const name of names) files.set('/' + name, await readFile(resolve(source, name)));
const listing = createServer((req, res) => {
  const data = files.get(new URL(req.url, 'http://127.0.0.1').pathname);
  res.writeHead(data ? 200 : 404, { 'Content-Type': 'application/json' });
  res.end(data);
});
const home = await mkdtemp(resolve(tmpdir(), 'market-channel-'));
const { enableMarket, rpc, stop } = createMarketHost({ entry }, home, {
  ...process.env, DSH_HOME: home, WORKFORCE_HOME: home, DSH_TELEMETRY_DISABLED: '1',
});
try {
  const base = remote ? source : `http://127.0.0.1:${await listen(listing)}/`;
  const urls = names.map(name => new URL(name, base).href);
  await enableMarket();
  await rpc('pluginMarket/setIndexes', { urls });
  const report = { dsh: host.version, source: remote ? 'public' : 'local', results: [] };
  for (const url of urls) {
    const query = { sort: { kind: 'index' }, offset: 0, limit: 50, refresh: true };
    const { entries } = await rpc('pluginMarket/search', { url, query });
    const found = entries.find(item => item.name === pkg.name);
    assert.ok(found, 'plugin missing from index');
    assert.equal(found.installation.status, 'not-installed');
    const compatible = found.versions.filter(item => item.compatibility.compatible).map(item => item.version);
    assert.ok(found.versions.some(v => v.version === '0.3.0'));
    assert.ok(found.versions.some(v => v.version === pkg.version));
    assert.ok(!found.versions.some(v => v.version === '0.0.0-stage'));
    assert.deepEqual(compatible, expected === 'none' ? [] : [expected]);
    assert.equal(found.defaultVersion ?? null, expected === 'none' ? null : expected);
    report.results.push({ index: new URL(url).pathname.split('/').pop(), compatible, recommended: found.defaultVersion ?? null });
  }
  await rpc('pluginMarket/setIndexes', { urls: [] });
  assert.deepEqual(await rpc('pluginMarket/listIndexes'), []);
  console.log(JSON.stringify(report));
} finally {
  await stop();
  if (listing.listening) await close(listing);
  await rm(home, { recursive: true, force: true, maxRetries: 6 });
}
