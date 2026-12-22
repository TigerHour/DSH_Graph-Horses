import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { marketInstallTarget, parseMarketIndex } from '@deepseek-ai/dsh-plugin-market-index';
import { buildIndex, repository, verifyRelease } from '../scripts/market.mjs';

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
