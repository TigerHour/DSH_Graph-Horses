import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { WorkforceStore } from '../src/domain/store.js';

async function fixture(t: { after(fn: () => Promise<void>): void }) {
  const root = await mkdtemp(join(tmpdir(), 'state-response-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  return { root, store: await WorkforceStore.open(join(root, 'state.json')) };
}

test('repeated JSON reads reuse one response per store and refresh before change listeners', async t => {
  const { root, store } = await fixture(t);
  const other = await WorkforceStore.open(join(root, 'second.json'));
  const baseline = store.snapshotJson();
  const second = other.snapshotJson();
  assert.equal(baseline, JSON.stringify(store.snapshot()));
  for (let n = 0; n < 100; n++) assert.equal(store.snapshotJson(), baseline);
  assert.equal(store['serialized'], baseline);
  const seen: string[] = [];
  const unbind = store.subscribe(() => seen.push(store.snapshotJson()));
  await store.saveProject({ name: 'private project', rootPath: root });
  unbind();
  assert.deepEqual(seen, [JSON.stringify(store.snapshot())]);
  assert.match(seen[0]!, /private project/);
  assert.equal(other.snapshotJson(), second);
  assert.doesNotMatch(second, /private project/);
  const copy = store.snapshot();
  copy.projects.length = 0;
  assert.equal(store.snapshotJson(), seen[0]);
  store.clearSnapshotJson();
  assert.equal(store['serialized'], undefined);
  assert.equal(store.snapshotJson(), seen[0]);
});

test('same-revision reload and replay invalidate old responses even without a write notification', async t => {
  const { root, store } = await fixture(t);
  await store.saveProject({ name: 'old title', rootPath: root });
  const before = store.snapshotJson();
  const disk = store.snapshot();
  disk.projects[0]!.name = 'replacement';
  await writeFile(store.filePath, JSON.stringify(disk));
  await store.reload();
  assert.notEqual(store.snapshotJson(), before);
  assert.match(store.snapshotJson(), /replacement/);
  disk.projects[0]!.name = 'replayed';
  await writeFile(store.filePath, JSON.stringify(disk));
  assert.equal(await store.transaction(() => { throw new Error('should not commit'); }, {}, () => 'done'), 'done');
  assert.match(store.snapshotJson(), /replayed/);
  assert.doesNotMatch(store.snapshotJson(), /replacement/);
});

test('large JSON responses bypass retention using the UTF-8 byte size', async t => {
  const { store } = await fixture(t);
  const state = store['state'];
  state.templates[0]!.name = '大'.repeat(710_000);
  const body = store.snapshotJson();
  assert.ok(body.length < 2 * 1024 * 1024 && Buffer.byteLength(body) > 2 * 1024 * 1024);
  assert.equal(store['serialized'], undefined);
  assert.equal(JSON.parse(body).templates[0].name.length, 710_000);
});
