import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { marketInstallTarget, parseMarketIndex } from '@deepseek-ai/dsh-plugin-market-index';
import { buildIndex, repository, verifiedNpmTimestamp, verifyPublicTarball, verifyRelease, waitForPublication } from '../scripts/market.mjs';

const json = async (file: string) => JSON.parse(await readFile(file, 'utf8'));
const pkg = await json('package.json');
const locales = { en: (await json('locale/en.json')).meta, zh: (await json('locale/zh.json')).meta };
const commit = '1234567890abcdef1234567890abcdef12345678';
const url = 'https://raw.githubusercontent.com/TigerHour/DSH_Graph-Horses/main/market/index.json';
const git = { type: 'git', url: repository, commit };
const input = { pkg, locales, source: git, publishTimestamp: 1797897600 };
const npm = { ...input, source: { type: 'npm', registry: 'https://registry.npmjs.org/' } };

test('official market parser resolves the icon, localized metadata, exact host, Git commit and pinned npm target', async () => {
  for (const { detail, description } of Object.values(locales)) {
    assert.ok(description);
    assert.ok((await readFile(detail, 'utf8')).includes(pkg.engines.dsh));
  }
  const gitIndex = buildIndex(input);
  assert.deepEqual(buildIndex(input, gitIndex), gitIndex);
  const plugin = parseMarketIndex(gitIndex, url).plugins[0]!;
  assert.equal(plugin.icon, new URL('icon.svg', url).href);
  assert.deepEqual(plugin.title, { en: locales.en.title, zh: locales.zh.title });
  assert.equal(plugin.versions[0]!.engines.dsh, pkg.engines.dsh);
  assert.deepEqual(marketInstallTarget(plugin.name, plugin.versions[0]!), { spec: `git+${repository}.git#${commit}` });
  const npmPlugin = parseMarketIndex(buildIndex(npm), url).plugins[0]!;
  assert.deepEqual(marketInstallTarget(npmPlugin.name, npmPlugin.versions[0]!), {
    spec: pkg.name + '@' + pkg.version, registry: 'https://registry.npmjs.org/',
  });
});

test('a new release preserves history, rejects rollback and never replaces existing npm bytes or silently switches sources', () => {
  const earlier = buildIndex({ ...input, pkg: { ...pkg, version: '0.2.3', engines: { dsh: '0.2.3-alpha.3' } } });
  const current = buildIndex(input, earlier);
  assert.deepEqual(current.plugins[0].versions.map((item: { version: string }) => item.version), [pkg.version, '0.2.3']);
  assert.throws(() => buildIndex({ ...input, pkg: { ...pkg, version: '0.1.0' } }, current), /roll/);
  assert.throws(() => buildIndex(npm, current), /channels/);
  assert.throws(() => buildIndex({ ...npm, publishTimestamp: 1 }, buildIndex(npm)), /overwrite/);
  assert.throws(() => buildIndex({ ...input, source: { ...git, commit: 'main' } }), /commit/);
  assert.throws(() => buildIndex({ ...input, source: { ...git, url: repository + '/other' } }));
  assert.throws(() => buildIndex({ ...input, source: { ...git, commit: '2'.repeat(40) } }, current), /overwrite/);
});

test('release gate binds successful checks, host, version, archive size, checksum and bytes', () => {
  const bytes = Buffer.from('acceptance fixture');
  const sha256 = createHash('sha256').update(bytes).digest('hex');
  const file = `${pkg.name}-${pkg.version}.tgz`;
  const checksum = `${sha256}  ${file}\n`;
  const receipt = {
    plugin: { name: pkg.name, version: pkg.version, engines: pkg.engines, archive: { file, sha256, bytes: bytes.length } },
    host: { version: pkg.engines.dsh },
    checks: { tests: { passed: 1, failed: 0 }, typecheck: true, build: true, lifecycle: true, upgrade: true,
      hostUnchanged: true, uiEmployee: true, uiWorkflow: true, reproducible: true },
  };
  verifyRelease(pkg, receipt, bytes, checksum);
  assert.throws(() => verifyRelease(pkg, receipt, Buffer.alloc(bytes.length), checksum));
  assert.throws(() => verifyRelease(pkg, receipt, bytes, sha256));
  assert.throws(() => verifyRelease(pkg, { ...receipt, checks: { ...receipt.checks, upgrade: false } }, bytes, checksum));
  assert.throws(() => verifyRelease(pkg, { ...receipt, host: { version: '0.1.0' } }, bytes, checksum));
});

test('npm validation can outlast the first minute without resubmitting or indexing the placeholder', async () => {
  let submits = 0, elapsed = 0;
  const pending = { versions: { '0.0.0-stage': { version: '0.0.0-stage' } } };
  const published = { versions: { [pkg.version]: { version: pkg.version } }, time: { [pkg.version]: '2026-12-22T05:10:00Z' } };
  const read = async () => !submits ? undefined : elapsed < 120000 ? pending : published;
  const pause = async (ms: number) => { elapsed += ms; };
  const submit = () => { submits++; };
  const result = await waitForPublication(pkg.version, read, submit, pause);
  assert.deepEqual(result, { version: pkg.version, published: published.time[pkg.version] });
  assert.deepEqual(await waitForPublication(pkg.version, read, submit, pause), result);
  assert.equal(submits, 1);
  assert.equal(elapsed, 120000);
});

test('npm verification alone cannot upload, and an unavailable registry is not a missing version', async () => {
  let elapsed = 0, submits = 0;
  const pause = async (ms: number) => { elapsed += ms; };
  await assert.rejects(waitForPublication(pkg.version, async () => undefined, undefined, pause), /verify-npm/);
  assert.equal(elapsed, 600000);
  await assert.rejects(waitForPublication(pkg.version, async () => { throw Error('registry offline'); },
    () => { submits++; }, pause), /registry offline/);
  assert.equal(submits, 0);
});

test('offline checks bind the public npm index, registry and archive to the same verified release', () => {
  const file = pkg.name + '-' + pkg.version + '.tgz';
  const index = Buffer.from(JSON.stringify(buildIndex(npm)));
  const registry = npm.source.registry + pkg.name;
  const archive = { file, sha256: 'fixture', integrity: 'sha512-fixture' };
  const published = {
    name: pkg.name, version: pkg.version, dsh: pkg.engines.dsh, registry, tarball: registry + '/-/' + file,
    sha256: archive.sha256, integrity: archive.integrity, publishedAt: new Date(npm.publishTimestamp * 1000).toISOString(),
    marketIndexSha256: createHash('sha256').update(index).digest('hex'),
  };
  const receipt = { plugin: { ...pkg, archive }, market: { npm: published } };
  assert.equal(verifiedNpmTimestamp(receipt, index), npm.publishTimestamp);
  assert.throws(() => verifiedNpmTimestamp(receipt, Buffer.from('tampered index')), /digest/);
  for (const key of ['name', 'version', 'dsh', 'sha256', 'integrity', 'registry', 'tarball']) {
    assert.throws(() => verifiedNpmTimestamp({ ...receipt, market: { npm: { ...published, [key]: 'different' } } }, index));
  }
});

test('npm waits out a cached 404 at the canonical tarball URL and rejects other errors or changed bytes', async () => {
  const url = npm.source.registry + pkg.name + '/-/' + pkg.name + '-' + pkg.version + '.tgz';
  const bytes = Buffer.from('accepted');
  const delays: number[] = [];
  let calls = 0;
  const read = async (input: string) => {
    assert.equal(input, url);
    return ++calls < 3 ? new Response(null, { status: 404 }) : new Response(bytes);
  };
  const wait = async (ms: number) => { delays.push(ms); };
  await verifyPublicTarball(url, bytes, read, wait);
  assert.equal(calls, 3);
  await assert.rejects(verifyPublicTarball(url, bytes, async () => new Response('different'), wait), /differs/);
  await assert.rejects(verifyPublicTarball(url, bytes, async () => new Response(null, { status: 403 }), wait), /403/);
  await assert.rejects(verifyPublicTarball('https://example.org/other', bytes, read, wait));
  assert.deepEqual(delays, [15000, 15000]);
  await assert.rejects(verifyPublicTarball(url, bytes, async () => new Response(null, { status: 404 }), wait), /404/);
  assert.equal(delays.length, 26);
});
