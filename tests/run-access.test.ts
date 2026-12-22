import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Context } from '@deepseek-ai/cordis';
import type { WorkforceStore } from '../src/domain/store.js';
import type { ProjectEmployee, WorkforceRun, WorkforceState } from '../src/domain/types.js';
import { createDelegationPolicy } from '../src/domain/delegation-policy.js';
import { WorkforceRuntime } from '../src/harness/runtime.js';
import { ancestorRuns, runTree } from '../src/harness/run-graph.js';
import { ProjectFiles } from '../src/harness/run-artifacts.js';

function employee(id: string, managerId?: string): ProjectEmployee {
  return { projectId: 'p', id, templateId: 'tpl-' + id, status: 'active', managerId, teamInstanceId: 't',
    modules: { collaboration: { allowedTemplateIds: [] } } } as unknown as ProjectEmployee;
}

test('100 candidate roster shares one read and new checks observe revoked permissions', () => {
  const employees = [employee('owner'), ...Array.from({ length: 100 }, (_, i) => employee(String(i), 'owner'))];
  const run = { id: 'root', employeeId: 'owner', projectId: 'p', employeeSnapshot: structuredClone(employees[0]) } as WorkforceRun;
  let reads = 0;
  const store = { snapshot() { reads++; return structuredClone({ employees, runs: [run] }); } } as unknown as WorkforceStore;
  const runtime = new WorkforceRuntime({} as Context, store, new Map());
  const roster = () => {
    const state = store.snapshot();
    return state.employees.slice(1).filter(runtime['delegationPolicy'](run, state)).map(item => item.id);
  };
  assert.equal(roster().length, 100);
  assert.equal(reads, 1);
  employees[0]!.modules.collaboration.allowedTemplateIds = ['tpl-7'];
  assert.deepEqual(roster(), ['7']);
  run.employeeSnapshot.modules.collaboration.allowedTemplateIds = ['tpl-8'];
  assert.deepEqual(roster(), [], 'both captured and current template restrictions are required');
  employees[0]!.status = 'paused';
  assert.throws(roster, /撤销/);
  assert.equal(reads, 4);
});

test('workflow delegation requires active descendants within the project and an acyclic manager chain', () => {
  const group = employee('group'), owner = employee('owner', 'group'), child = employee('child', 'owner'), sibling = employee('sibling', 'group');
  const state = { employees: [group, owner, child, sibling] } as WorkforceState;
  const run = { projectId: 'p', conversationWorkflow: { instanceId: 'wf', stepId: 'step' } } as WorkforceRun;
  const policy = (ids: string[]) => createDelegationPolicy(state, run, [owner, group], ids);
  assert.equal(policy([])(child), false);
  const allowed = policy(['child', 'sibling']);
  assert.equal(allowed(child), true);
  assert.equal(allowed(sibling), false);
  assert.equal(allowed({ ...child, projectId: 'foreign' }), false);
  assert.equal(allowed({ ...child, status: 'paused' }), false);
  group.managerId = 'child';
  assert.equal(policy(['child'])(child), false);
});

test('run graph walks unordered records and fails closed on malformed parents', () => {
  const root = { id: 'root', projectId: 'p' } as WorkforceRun;
  const child = { ...root, id: 'child', parentRunId: root.id };
  const leaf = { ...root, id: 'leaf', parentRunId: child.id };
  const runs = [leaf, root, child];
  assert.deepEqual(ancestorRuns(runs, leaf), [child, root]);
  assert.deepEqual(runTree(runs, root.id), [root, child, leaf]);
  assert.throws(() => ancestorRuns([child], leaf), /不存在/);
  assert.throws(() => ancestorRuns(runs, { ...child, projectId: 'foreign' }), /不存在/);
  root.parentRunId = leaf.id;
  assert.throws(() => ancestorRuns(runs, leaf), /循环/);
  assert.throws(() => runTree(runs, root.id), /循环/);
});

test('project file copies enforce byte limits, cancellation, binary handling and fresh permissions', async t => {
  const root = await mkdtemp(join(tmpdir(), 'run-files-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  let revoked = false;
  const files = new ProjectFiles(root, 6, () => { if (revoked) throw new Error('revoked'); });
  const signal = new AbortController().signal;
  await writeFile(join(root, 'note.md'), '中文');
  assert.equal(await files.readFile('note.md', signal), '中文');
  assert.deepEqual(await files.deliver('note.md'), { content: '中文', mediaType: 'text/markdown' });
  await writeFile(join(root, 'note.md'), '中文!');
  await assert.rejects(files.readFile('note.md', signal), /大小受限/);
  assert.match((await files.deliver('note.md')).mediaType!, /too-large/);
  await writeFile(join(root, 'note.md'), Buffer.from([0xff, 0]));
  assert.match((await files.deliver('note.md')).mediaType!, /binary/);
  await assert.rejects(files.readFile('note.md', AbortSignal.abort(new Error('stopped'))), /stopped/);
  await assert.rejects(files.readFile('../outside', signal), /范围/);
  revoked = true;
  await assert.rejects(files.readFile('note.md', signal), /revoked/);
  assert.equal((await files.deliver('note.md')).content, undefined);
});
