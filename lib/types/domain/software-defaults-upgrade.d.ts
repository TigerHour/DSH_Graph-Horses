import type { EmployeeTemplate, TeamTemplate, WorkflowTemplate, WorkforceState } from './types.js';
export interface SoftwareDefaultsUpgradePlan {
    templateUpdates: EmployeeTemplate[];
    teamUpdate?: TeamTemplate;
    workflowUpdate?: WorkflowTemplate;
    removeWorkflowIds: string[];
    skipped: string[];
}
/**
 * Plan an explicit upgrade, never reseed on ordinary state opening. Custom library
 * definitions, existing sources and all adopted project instances/history are retained.
 * The caller owns the single durable transaction and any busy-workflow fences.
 */
export declare function planSoftwareDefaultsUpgrade(state: WorkforceState, now: string): SoftwareDefaultsUpgradePlan;
/** Apply inside WorkforceStore.transaction: its normal library synchronizer updates eligible
 * adopted managerId/bindings to the new team, preserving employee IDs/modules and history.
 * Validate all versions before editing so a stale plan cannot partially apply in memory.
 */
export declare function applySoftwareDefaultsUpgrade(state: WorkforceState, plan: SoftwareDefaultsUpgradePlan): void;
