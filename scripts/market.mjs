/**
 * Build the DSH Discover feeds from the accepted archive, never from a working
 * directory install. The Git channel stays updatable even without npm access.
 */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import { marketInstallTarget, parseMarketIndex } from '@deepseek-ai/dsh-plugin-market-index';
import { checkVersionAlignment } from './check-version-alignment.mjs';
import { harnessVersion } from '../integration/harness-baseline.mjs';
import { verifyBundleTree } from './market-bundle.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const repository = 'https://github.com/TigerHour/DSH_Graph-Horses';
const raw = 'https://raw.githubusercontent.com/TigerHour/DSH_Graph-Horses/main/market/';
const registry = 'https://registry.npmjs.org/';
const readJson = async file => JSON.parse(await readFile(resolve(root, file), 'utf8'));
const digest = (value, algorithm = 'sha256', encoding = 'hex') => createHash(algorithm).update(value).digest(encoding);
const indexName = type => type === 'git' ? 'index.json' : 'npm.json';

export function buildIndex({ pkg, locales, source, publishTimestamp }, previous) {
  const kind = source.type;
  assert.ok(kind === 'git' || kind === 'npm');
  if (kind === 'git') assert.equal(source.url, repository);
  else assert.equal(source.registry, registry);
  const url = raw + indexName(kind);
  if (previous) parseMarketIndex(previous, url);
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml');
  assert.ok(Number.isSafeInteger(publishTimestamp) && publishTimestamp > 0);
  const before = previous?.plugins.find(item => item.name === pkg.name);
  const versions = before?.versions ?? [];
  assert.ok(versions.every(item => item.source.type === kind), 'Do not change update channels in place');
  const release = { version: pkg.version, publishTimestamp, engines: { dsh: pkg.engines.dsh }, source };
  const same = versions.find(item => item.version === pkg.version);
  if (same && (kind === 'npm' || same.engines.dsh === pkg.engines.dsh)) {
    assert.deepEqual(release, same, 'Refusing to overwrite a published version. Use a distinct verified build.');
  }
  const plugin = {
    name: pkg.name, author: pkg.author,
    title: { en: locales.en.title, zh: locales.zh.title },
    description: { en: locales.en.description, zh: locales.zh.description },
    icon: './icon.svg', homepage: repository + '/tree/main/market', repository: { url: repository },
    metadata: { category: 'productivity', keywords: pkg.keywords, labels: ['workflow', 'knowledge'] },
    versions: [release, ...versions.filter(item => item.version !== pkg.version)],
  };
  const index = {
    format: 1,
    title: { en: 'Graph Horses · DSH Plugins', zh: 'Graph Horses · DSH 插件市场' },
    description: { en: 'Independent plugins by TigerHour', zh: 'TigerHour 维护的第三方插件索引' },
    metadata: {
      categories: { productivity: { title: { en: 'Productivity', zh: '生产力' } } },
      labels: { workflow: { title: { en: 'Workflow', zh: '工作流' } }, knowledge: { title: { en: 'Knowledge', zh: '知识库' } } },
    },
    plugins: [plugin, ...(previous?.plugins ?? []).filter(item => item.name !== pkg.name)],
  };
  const parsed = parseMarketIndex(index, url).plugins[0];
  assert.equal(parsed.versions[0].version, pkg.version, 'Cannot roll the public feed back');
  const { spec } = marketInstallTarget(pkg.name, parsed.versions[0]);
  assert.equal(spec, kind === 'npm' ? `${pkg.name}@${pkg.version}` : `git+${repository}.git#${source.commit}`);
  return index;
}

export function verifyRelease(pkg, receipt, bytes, checksum) {
  const { plugin, host, checks } = receipt;
  assert.equal(plugin.name, pkg.name);
  assert.equal(plugin.version, pkg.version);
  assert.deepEqual(plugin.engines, pkg.engines);
  assert.equal(host.version, harnessVersion);
  assert.equal(pkg.engines.dsh, harnessVersion);
  assert.equal(plugin.archive.file, `${pkg.name}-${pkg.version}.tgz`);
  assert.equal(bytes.byteLength, plugin.archive.bytes);
  assert.equal(digest(bytes), plugin.archive.sha256);
  assert.equal(checksum.trim(), `${plugin.archive.sha256}  ${plugin.archive.file}`);
  assert.equal(checks.tests.failed, 0);
  assert.ok(checks.tests.passed > 0);
  for (const check of ['typecheck', 'build', 'lifecycle', 'upgrade', 'hostUnchanged', 'uiEmployee', 'uiWorkflow', 'reproducible']) {
    assert.equal(checks[check], true, `Missing acceptance: ${check}`);
  }
}

async function registryVersion(pkg) {
  const response = await fetch(registry + pkg.name, { redirect: 'error', signal: AbortSignal.timeout(20_000) });
  if (response.status === 404) return;
  assert.equal(response.status, 200, 'Cannot confirm registry availability');
  const json = await response.json();
  const record = json.versions?.[pkg.version];
  if (record) return { ...record, published: json.time[pkg.version] };
}

async function publishVerified(pkg, archive, bytes) {
  let record = await registryVersion(pkg);
  if (!record) {
    assert.ok(process.env.npm_execpath, 'Run through npm run release:npm');
    execFileSync(process.execPath, [process.env.npm_execpath, 'publish', archive, '--access=public', '--tag=latest',
      '--registry=' + registry, '--ignore-scripts'], { cwd: root, stdio: 'inherit' });
    for (let i = 0; !record && i < 10; i++) {
      if (i) await delay(3000);
      record = await registryVersion(pkg);
    }
  }
  assert.ok(record, 'Publication not visible yet. Run the same command again to verify it.');
  assert.equal(record.name, pkg.name);
  assert.equal(record.version, pkg.version);
  assert.equal(record.engines.dsh, harnessVersion);
  assert.equal(record.dist.integrity, 'sha512-' + digest(bytes, 'sha512', 'base64'), 'npm version has different bytes');
  assert.equal(new URL(record.dist.tarball).origin, new URL(registry).origin);
  const download = await fetch(record.dist.tarball, { redirect: 'error', signal: AbortSignal.timeout(60_000) });
  assert.ok(download.ok);
  assert.equal(digest(Buffer.from(await download.arrayBuffer())), digest(bytes), 'Downloaded package differs');
  return Math.floor(Date.parse(record.published) / 1000);
}

async function main(command) {
  assert.ok(['check', 'refresh', 'publish'].includes(command), 'Expected check, refresh or publish');
  await checkVersionAlignment(root);
  const pkg = await readJson('package.json');
  const build = `${pkg.version}-dsh-${harnessVersion.slice(pkg.version.length + 1) || 'stable'}`;
  const receipt = await readJson(`integration/verification-${build}.json`);
  const archive = resolve(root, 'releases', 'v' + build, `${pkg.name}-${pkg.version}.tgz`);
  const bytes = await readFile(archive);
  verifyRelease(pkg, receipt, bytes, await readFile(archive + '.sha256', 'utf8'));
  const locales = { en: (await readJson('locale/en.json')).meta, zh: (await readJson('locale/zh.json')).meta };
  const { commit, publishTimestamp } = receipt.market;
  assert.match(commit, /^[0-9a-f]{40}$/);
  const packed = file => execFileSync('git', ['show', commit + ':' + file], { cwd: root, maxBuffer: 2_000_000 });
  assert.deepEqual(JSON.parse(packed('package.json')), pkg, 'Manifest changed since packing');
  for (const language of ['zh', 'en']) {
    assert.deepEqual(JSON.parse(packed('locale/' + language + '.json')).meta, locales[language]);
  }
  await verifyBundleTree(root, archive, commit);
  const icon = await readFile(resolve(root, 'icon.svg'));
  assert.deepEqual(packed('icon.svg'), icon);
  const dir = resolve(root, 'market');
  if (command === 'check') assert.deepEqual(await readFile(resolve(dir, 'icon.svg')), icon);
  else { await mkdir(dir, { recursive: true }); await writeFile(resolve(dir, 'icon.svg'), icon); }
  async function sync(source, timestamp) {
    const name = indexName(source.type);
    const previous = await readJson('market/' + name).catch(error => {
      if (error.code !== 'ENOENT' || command === 'check') throw error;
    });
    const index = buildIndex({ pkg, locales, source, publishTimestamp: timestamp }, previous);
    if (command === 'check') assert.deepEqual(index, previous, 'Public index is stale');
    else await writeFile(resolve(dir, name), JSON.stringify(index, null, 2) + '\n');
    console.log(raw + name, pkg.name + '@' + pkg.version, pkg.engines.dsh);
  }
  await sync({ type: 'git', url: repository, commit }, publishTimestamp);
  if (command === 'publish') {
    const published = await publishVerified(pkg, archive, bytes);
    await sync({ type: 'npm', registry }, published);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main(process.argv[2]);
