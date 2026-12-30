import type { WorkforceState } from '../domain/types.js';
import type { WorkflowRun } from './types.js';
/** Shared by explicit workflow cancellation and project team removal, inside one transaction. */
export declare function cancelWorkflow(state: WorkforceState, flow: WorkflowRun, at: string, message?: string): void;
