import type { WorkforceState } from '../domain/types.js';
/** Validate the complete ledger on load/commit, including both directions of task links. */
export declare function validateWorkflowRuns(state: WorkforceState): void;
