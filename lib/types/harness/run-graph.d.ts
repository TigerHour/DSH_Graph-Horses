import type { WorkforceRun } from '../domain/types.js';
export declare function requireRun(runs: readonly WorkforceRun[], id: string): WorkforceRun;
/** Walk one immutable store snapshot. A malformed parent chain must fail closed. */
export declare function ancestorRuns(runs: readonly WorkforceRun[], run: WorkforceRun): WorkforceRun[];
/** One coherent snapshot, even when unrelated projects have long delegation histories. */
export declare function runTree(runs: readonly WorkforceRun[], rootId: string): WorkforceRun[];
