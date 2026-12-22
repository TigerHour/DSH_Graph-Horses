/** Materialize a pinned Git install from npm pack, without changing the source checkout or any existing ref. */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFile, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

function git(cwd, args, env = process.env) {
  return execFileSync('git', args, { cwd, env, encoding: 'utf8', maxBuffer: 8_000_000 }).trim();
}

/** An isolated Git index records the package payload, root build lock and checkout rules. */
async function bundleTree(root, archive) {
  const temp = await mkdtemp(resolve(tmpdir(), 'graph-horses-tree-'));
  try {
    const tar = (...args) => execFileSync('tar', args, { encoding: 'utf8', cwd: temp, maxBuffer: 8_000_000 });
    const files = tar('-tzf', archive).trim().split(/\r?\n/);
    for (const file of files) {
      assert.ok(file.startsWith('package/') && !file.includes('\\') && !file.includes(':'));
      assert.ok(!file.split('/').some(part => ['', '.', '..', '.git', 'node_modules', 'tests', '.npmrc', '.env'].includes(part)));
      assert.ok(!file.endsWith('.patch'), file);
    }
    assert.ok(tar('-tvzf', archive).trim().split(/\r?\n/).every(line => line.startsWith('-')), 'Expected regular files only');
    tar('-xzf', archive);
    const dir = resolve(temp, 'package');
    const lock = resolve(dir, 'build-support/dependencies.lock.json');
    await copyFile(lock, resolve(dir, 'package-lock.json'));
    // A Git client can have core.autocrlf=true. Preserve the exact tar bytes,
    // including the pinned Wiki sources and notices, on every checkout.
    await writeFile(resolve(dir, '.gitattributes'), '* -text\n', { flag: 'wx' });
    const gitDir = git(root, ['rev-parse', '--absolute-git-dir']);
    const env = { ...process.env, GIT_DIR: gitDir, GIT_WORK_TREE: dir, GIT_INDEX_FILE: resolve(temp, 'index') };
    git(dir, ['read-tree', '--empty'], env);
    git(dir, ['-c', 'core.autocrlf=false', '-c', 'core.filemode=false', 'add', '--force', '--all', '--', '.'], env);
    assert.equal(git(dir, ['ls-files', '-z'], env).split('\0').length - 1, files.length + 2);
    return git(dir, ['write-tree'], env);
  } finally { await rm(temp, { recursive: true, force: true, maxRetries: 5 }); }
}

export async function verifyBundleTree(root, archive, commit) {
  assert.match(commit, /^[0-9a-f]{40}$/);
  const expected = git(root, ['rev-parse', '--verify', commit + '^{tree}']);
  assert.equal(await bundleTree(root, archive), expected, 'Pinned Git installation differs from the accepted archive');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const archive = resolve(process.argv[2]);
  const pkg = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const tree = await bundleTree(root, archive);
  const commit = git(root, ['commit-tree', tree, '-m', `Distribute ${pkg.name}@${pkg.version} for DSH ${pkg.engines.dsh}`]);
  await verifyBundleTree(root, archive, commit);
  console.log(JSON.stringify({ commit, publishTimestamp: Number(git(root, ['show', '-s', '--format=%ct', commit])) }));
}
