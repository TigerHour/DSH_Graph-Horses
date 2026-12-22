/**
 * Exercise the official Web profile, public Remote market and Plugin Manager.
 * Use a throwaway DSH_HOME and never pass user configuration to the profile.
 */
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { access, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { parseMarketIndex, marketInstallTarget } from '@deepseek-ai/dsh-plugin-market-index';
import { authenticateWeb, redactWebAuth } from '../integration/web-auth.mjs';
import { harnessVersion, resolveCliInstallation } from '../integration/harness-baseline.mjs';

const root = process.cwd();
const installation = await resolveCliInstallation(root);
const pkg = JSON.parse(await readFile('package.json', 'utf8'));
const home = await mkdtemp(resolve(tmpdir(), 'graph-horses-market-'));
const env = { ...process.env, DSH_HOME: home, WORKFORCE_HOME: home, DSH_TELEMETRY_DISABLED: '1' };
// A new profile alone would still share pnpm's cached files with other tests.
env.pnpm_config_store_dir = env.npm_config_store_dir = resolve(home, 'package-store');
const experimental = '@deepseek-ai/dsh-experimental-plugin-market-bundle';
let child, cookie, log, base;
const listen = server => new Promise((done, reject) => {
  server.once('error', reject);
  server.listen(0, '127.0.0.1', () => done(server.address().port));
});
const close = server => new Promise(done => server.close(done));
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
  log = '';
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
const digest = (value, algorithm = 'sha256', encoding = 'hex') => createHash(algorithm).update(value).digest(encoding);
const checks = [];
async function comparePayload(expectedRoot, actualRoot) {
  let checked = 0;
  const compare = async (name = '') => {
    for (const entry of await readdir(resolve(expectedRoot, name), { withFileTypes: true })) {
      const path = name + entry.name;
      if (entry.isDirectory()) { await compare(path + '/'); continue; }
      assert.ok(entry.isFile(), 'unexpected non-file in the reference tarball');
      const expected = await readFile(resolve(expectedRoot, path));
      const actual = await readFile(resolve(actualRoot, path));
      assert.equal(digest(actual), digest(expected), path);
      checked++;
    }
  };
  await compare();
  return checked;
}
let index, registry, archiveBytes, tarRequests = 0;
const listing = createServer((request, response) => {
  const path = new URL(request.url, 'http://127.0.0.1/').pathname;
  if (path === '/index.json' || path === '/next.json') {
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end(index);
  } else if (archiveBytes && path === '/' + pkg.name) {
    const record = { ...pkg, dist: { tarball: registry + 'plugin.tgz', integrity: 'sha512-' + digest(archiveBytes, 'sha512', 'base64') } };
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ name: pkg.name, versions: { [pkg.version]: record }, 'dist-tags': { latest: pkg.version },
      time: { [pkg.version]: new Date().toISOString() } }));
  } else if (archiveBytes && path === '/plugin.tgz') {
    tarRequests++;
    response.writeHead(200, { 'Content-Type': 'application/octet-stream' });
    response.end(archiveBytes);
  } else if (archiveBytes && request.method === 'GET') {
    response.writeHead(302, { Location: 'https://registry.npmjs.org' + path });
    response.end();
  } else { response.writeHead(404); response.end(); }
});
try {
  const revision = harnessVersion.slice(pkg.version.length + 1) || 'stable';
  const reference = resolve(process.env.WORKFORCE_MARKET_ARCHIVE ||
    `releases/v${pkg.version}-dsh-${revision}/${pkg.name}-${pkg.version}.tgz`);
  const archiveSha256 = digest(await readFile(reference));
  if (!process.env.WORKFORCE_MARKET_ARCHIVE) {
    assert.equal((await readFile(reference + '.sha256', 'utf8')).split(' ')[0], archiveSha256);
  }
  execFileSync('tar', ['-xzf', reference, '-C', home]);
  const expectedRoot = resolve(home, 'package');
  // A loopback registry exercises the exact npm tarball before public publication.
  if (process.env.WORKFORCE_MARKET_ARCHIVE) {
    assert.ok(!process.env.WORKFORCE_MARKET_URL);
    archiveBytes = await readFile(resolve(process.env.WORKFORCE_MARKET_ARCHIVE));
    registry = `http://127.0.0.1:${await listen(listing)}/`;
    // pnpm also verifies the lockfile when removing a bundle. Keep that lookup
    // on the same isolated registry used by installation for the entire profile.
    env.npm_config_registry = registry;
    env.pnpm_config_registry = registry;
    index = JSON.stringify({ format: 1, title: 'Isolated npm acceptance', plugins: [{ name: pkg.name,
      versions: [{ version: pkg.version, publishTimestamp: Math.floor(Date.now() / 1000),
        engines: { dsh: harnessVersion }, source: { type: 'npm', registry } }] }] });
  } else index = await readFile(process.env.WORKFORCE_MARKET_FILE || 'market/index.json', 'utf8');
  const url = process.env.WORKFORCE_MARKET_URL || (registry ? registry + 'index.json' : `http://127.0.0.1:${await listen(listing)}/index.json`);
  const plugin = parseMarketIndex(JSON.parse(index), url).plugins.find(entry => entry.name === pkg.name);
  const version = plugin.versions.find(item => item.version === pkg.version);
  assert.equal(version.engines.dsh, harnessVersion);
  const target = marketInstallTarget(pkg.name, version);
  await start();
  const bundles = await rpc('pluginManager/listBundles', { options: { names: [experimental] } });
  assert.equal(bundles[0]?.name, experimental);
  await rpc('pluginManager/setBundleEnabled', { name: experimental, enabled: true });
  await start();
  await rpc('pluginMarket/setIndexes', { urls: [url] });
  const query = { sort: { kind: 'index' }, offset: 0, limit: 50, refresh: true };
  const result = await rpc('pluginMarket/search', { url, query });
  const found = result.entries.find(item => item.name === pkg.name);
  assert.equal(found.defaultVersion, pkg.version);
  assert.equal(found.installation.status, 'not-installed');
  const recommended = found.versions.find(item => item.version === pkg.version);
  assert.equal(recommended.compatibility.compatible, true);
  assert.deepEqual(recommended.install, target);
  checks.push('official market recommends the expected compatible bundle and exact install target');
  console.log('Compatible', target.spec);
  let discoveryError;
  // The loopback registry exercises packaging before there are public package files.
  if (version.source.type === 'git' || version.source.registry === 'https://registry.npmjs.org/') {
    try {
      for (const language of ['zh', 'en']) {
        const detail = await rpc('pluginMarket/readEntryDetail', { url, name: pkg.name, version: pkg.version, language });
        assert.equal(detail.status, 'found', JSON.stringify(detail).slice(0, 200));
        const file = language === 'zh' ? 'docs/DETAIL.zh.md' : 'docs/DETAIL.md';
        assert.equal(detail.markdown, await readFile(resolve(expectedRoot, file), 'utf8'));
        checks.push(`the Discover ${language} detail page matches the accepted archive`);
        console.log('Discover localized document verified', language);
      }
    } catch (error) { discoveryError = error; console.warn(redactWebAuth(error.message).slice(0, 400)); }
  }
  const expected = { name: pkg.name, version: pkg.version };
  const resultOf = async (method, args) => {
    const result = await rpc(method, args);
    const operation = { method, application: result.application, stage: result.stage, exit: result.packageResult?.exitCode,
      timeout: result.packageResult?.timedOut ?? false };
    console.log(JSON.stringify(operation));
    if (result.application === 'failed') {
      const profile = resolve(home, 'profiles/web');
      const manifest = JSON.parse(await readFile(resolve(profile, 'package.json'), 'utf8'));
      console.error(JSON.stringify({ dependency: Boolean(manifest.dependencies?.[pkg.name]),
        bundle: manifest.dsh?.profile?.bundles?.includes(pkg.name) ?? false,
        installedFiles: await access(resolve(profile, 'node_modules', pkg.name, 'package.json')).then(() => true, () => false) }));
    }
    assert.ok(['applied', 'restart-required'].includes(result.application),
      method + ' ' + redactWebAuth(JSON.stringify([result.error, result.packageResult?.output?.slice(-1600)])));
    return result;
  };
  await resultOf('pluginManager/installBundle', { spec: target.spec, options: { expected, enabled: true, saveExact: true,
    ...(target.registry && { registry: target.registry }) } });
  await start();
  const installed = resolve(home, 'profiles/web/node_modules', pkg.name);
  const installedPkg = JSON.parse(await readFile(resolve(installed, 'package.json'), 'utf8'));
  assert.equal(installedPkg.version, pkg.version);
  assert.equal(installedPkg.engines.dsh, harnessVersion);
  const installedFiles = await comparePayload(expectedRoot, installed);
  assert.ok(installedFiles > 0);
  console.log('Compared', installedFiles, 'files with the reference archive');
  const current = (await rpc('pluginMarket/search', { url, query })).entries.find(item => item.name === pkg.name);
  assert.equal(current.installation.status, 'installed');
  const [record] = await rpc('pluginManager/listBundles', { options: { names: [pkg.name] } });
  assert.equal(record.update, version.source.type === 'git' ? 'git' : 'registry');
  const detail = await rpc('pluginManager/readBundleDetail', { name: pkg.name, language: 'zh' });
  assert.match(JSON.stringify(detail), /Graph Horses/);
  assert.ok(JSON.stringify(detail).includes(harnessVersion), 'localized detail must identify its exact DSH build');
  checks.push('the installed bundle exposes its localized detail document');
  const state = await fetch(base + '/digital-workers/api/state', { headers: { Cookie: cookie } });
  assert.equal(state.status, 200);
  assert.equal(state.headers.get('cache-control'), 'no-store');
  assert.ok((await state.json()).templates.length);
  checks.push('installation, restart, exact artifact digests, private state API and native update method');
  if (version.source.type === 'git') {
    // A second private index simulates the next release. No synthetic target is installed or published.
    const sibling = JSON.parse(index);
    const owner = sibling.plugins.find(item => item.name === pkg.name);
    const [major, minor, patch] = pkg.version.split('.').map(Number);
    const higher = `${major}.${minor}.${patch + 1}`;
    const latest = `${major}.${minor}.${patch + 2}`;
    owner.versions.unshift({ ...version, version: higher, source: { ...version.source, commit: 'a'.repeat(40) } },
      { ...version, version: latest, engines: { dsh: '99.0.0' }, source: { ...version.source, commit: 'b'.repeat(40) } });
    const original = index;
    index = JSON.stringify(sibling);
    const updateUrl = `http://127.0.0.1:${listing.listening ? listing.address().port : await listen(listing)}/next.json`;
    await rpc('pluginMarket/setIndexes', { urls: [url, updateUrl] });
    const offered = (await rpc('pluginMarket/search', { url: updateUrl, query })).entries.find(item => item.name === pkg.name);
    assert.equal(offered.defaultVersion, higher, 'a newer incompatible host must not become the recommendation');
    assert.equal(offered.installation.status, 'update-available');
    assert.equal(offered.versions.find(item => item.version === higher).update, true);
    assert.equal(offered.versions.find(item => item.version === latest).compatibility.compatible, false);
    assert.equal(offered.versions.find(item => item.version === pkg.version).update, false);
    index = original;
    await rpc('pluginMarket/setIndexes', { urls: [url] });
    console.log('Update recognition verified');
    checks.push('local future-version simulation detects a higher compatible Git build and skips incompatible builds');
  }
  if (archiveBytes) {
    assert.ok(tarRequests > 0, 'the isolated registry must serve the exact archive');
  }
  await resultOf('pluginManager/removeBundle', { name: pkg.name });
  await start();
  const after = (await rpc('pluginMarket/search', { url, query })).entries.find(item => item.name === pkg.name);
  assert.equal(after.installation.status, 'not-installed');
  const removed = await fetch(base + '/digital-workers/api/state', { headers: { Cookie: cookie } });
  assert.ok(!removed.ok || !removed.headers.get('content-type')?.includes('application/json'));
  await rpc('pluginMarket/setIndexes', { urls: [] });
  assert.deepEqual(await rpc('pluginMarket/listIndexes'), []);
  checks.push('official removal, restart, unmounted API and independent index removal');
  if (discoveryError) throw discoveryError;
  const report = JSON.stringify({ dsh: harnessVersion, ...expected, update: record.update, archiveSha256, installedFiles, checks,
    ...(archiveBytes ? { localRegistry: true, tarRequests } : { url, target }) }, null, 2);
  if (process.env.WORKFORCE_MARKET_REPORT) await writeFile(resolve(process.env.WORKFORCE_MARKET_REPORT), report + '\n');
  console.log(report);
} finally {
  await stop();
  if (listing.listening) await close(listing);
  await rm(home, { recursive: true, force: true, maxRetries: 6 });
}
