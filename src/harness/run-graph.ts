import type { WorkforceRun } from '../domain/types.js';

export function requireRun(runs: readonly WorkforceRun[], id: string): WorkforceRun {
  const run = runs.find(item => item.id === id);
  if (!run) throw new Error('任务不存在');
  return run;
}

/** Walk one immutable store snapshot. A malformed parent chain must fail closed. */
export function ancestorRuns(runs: readonly WorkforceRun[], run: WorkforceRun): WorkforceRun[] {
  if (!run.parentRunId) return [];
  const index = new Map(runs.map(item => [item.id, item]));
  const seen = new Set([run.id]);
  const parents: WorkforceRun[] = [];
  while (run.parentRunId) {
    if (seen.has(run.parentRunId)) throw new Error('任务委派关系存在循环');
    const parent = index.get(run.parentRunId);
    if (!parent || parent.projectId !== run.projectId) throw new Error('任务不存在');
    parents.push(parent);
    seen.add(parent.id);
    run = parent;
  }
  return parents;
}

/** One coherent snapshot, even when unrelated projects have long delegation histories. */
export function runTree(runs: readonly WorkforceRun[], rootId: string): WorkforceRun[] {
  const children = new Map<string, WorkforceRun[]>();
  for (const run of runs) {
    if (!run.parentRunId) continue;
    const siblings = children.get(run.parentRunId);
    if (siblings) siblings.push(run);
    else children.set(run.parentRunId, [run]);
  }
  const root = requireRun(runs, rootId);
  const tree = [root];
  for (const run of tree) {
    for (const child of children.get(run.id) ?? []) {
      if (child.id === rootId) throw new Error('任务委派关系存在循环');
      tree.push(child);
    }
  }
  return tree;
}
