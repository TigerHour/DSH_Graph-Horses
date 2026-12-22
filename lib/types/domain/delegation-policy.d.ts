import type { ProjectEmployee, WorkforceRun, WorkforceState } from './types.js';
/** Compile a single synchronous roster check. Never retain grants across turns or awaits. */
export declare function createDelegationPolicy(state: WorkforceState, run: WorkforceRun, authorities: readonly ProjectEmployee[], activeEmployeeIds?: readonly string[]): (target: ProjectEmployee) => boolean;
