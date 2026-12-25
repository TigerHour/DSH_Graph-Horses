import type { ProjectEmployee, WorkforceState } from '../domain/types.js';
import type { WorkflowRun } from './types.js';
/** Only reviewed delivery is shared. File bodies still go through the recipient's file tool. */
export declare function buildStepRequest(flow: WorkflowRun, index: number, _employee: ProjectEmployee, state: WorkforceState, feedback?: string): string;
