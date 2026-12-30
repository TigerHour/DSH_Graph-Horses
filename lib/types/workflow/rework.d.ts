import type { WorkforceRun } from '../domain/types.js';
import type { WorkflowRun } from './types.js';
/** Runtime failure retries locally; only a rejected acceptance uses the configured return. */
export declare function workflowRetryPlan(flow: WorkflowRun, task?: Pick<WorkforceRun, 'acceptance'>): {
    currentIndex: number;
    targetIndex: number;
    exhaustedIndex: number;
};
