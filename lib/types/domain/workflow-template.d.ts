import type { TeamTemplate, WorkflowRole, WorkflowTemplate } from './types.js';
/** Unused historical roles remain stored but do not require an execution binding. */
export declare function usedWorkflowRoles(workflow: Pick<WorkflowTemplate, 'roles' | 'steps'>): WorkflowRole[];
export declare function validateWorkflowTemplates(templates: unknown): asserts templates is WorkflowTemplate[];
export declare function bindWorkflow(team: TeamTemplate, workflow: WorkflowTemplate, bindings: Record<string, string>): void;
