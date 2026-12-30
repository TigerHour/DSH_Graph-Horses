import type { EmployeeTemplate, TeamTemplate, WorkflowTeamSnapshot, WorkflowTemplate } from './types.js';
type Definition = Pick<WorkflowTemplate, 'roles' | 'steps' | 'team'>;
export declare function captureWorkflowTeam(team: TeamTemplate, templates: EmployeeTemplate[]): WorkflowTeamSnapshot;
/** Adopt explicitly; ambiguous names never select an arbitrary team member. */
export declare function adoptWorkflowTeam(workflow: Definition, team: TeamTemplate, templates: EmployeeTemplate[], bindings?: Record<string, string>): Definition;
/** Only an exact existing hand-off proves legacy assignments; no name-based auto-adoption. */
export declare function inferWorkflowTeam(workflow: WorkflowTemplate, teams: TeamTemplate[], templates: EmployeeTemplate[]): Definition | undefined;
/** Remap only snapshot-local identities; external source provenance may remain detached. */
export declare function remapWorkflowTeam(workflow: Pick<WorkflowTemplate, 'team' | 'roles'>, templates: ReadonlyMap<string, string>, teams: ReadonlyMap<string, string>, fresh: () => string): Pick<WorkflowTemplate, 'team' | 'roles'>;
export {};
