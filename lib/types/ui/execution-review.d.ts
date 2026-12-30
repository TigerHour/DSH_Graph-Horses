import type { WorkforceRun, WorkforceState } from '../domain/types.js';
import type { WorkforceClient } from './client.js';
/** Match the exact attempt before dispatching to its authoritative review service. */
export declare function executionReviewContext(state: WorkforceState, run: WorkforceRun): {
    task: import("../work/types.js").WorkTask | undefined;
    flow: import("../workflow/types.js").WorkflowRun | undefined;
    step: import("../workflow/types.js").WorkflowStepRun | undefined;
    current: boolean;
    reviewable: boolean;
};
export declare function reviewExecution(client: WorkforceClient, state: WorkforceState, run: WorkforceRun, decision: 'accepted' | 'rejected', note: string, requestId: string): Promise<unknown>;
