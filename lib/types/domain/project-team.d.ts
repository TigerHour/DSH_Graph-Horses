import type { CancelProjectTeamsInput, ConfigureProjectTeamInput, CreateEmployeeInput, ProjectEmployee, ProjectTeam, WorkforceState } from './types.js';
/** Called inside the store's single transaction, so employees and workflows commit together. */
export declare function installProjectTeam(state: WorkforceState, input: ConfigureProjectTeamInput, createEmployee: (input: CreateEmployeeInput, teamInstanceId: string) => ProjectEmployee): ProjectTeam;
/** Team-level gate also applies to legacy memory compatibility paths. */
export declare function projectTeamKnowledgeEnabled(state: WorkforceState, employee: Pick<ProjectEmployee, 'id' | 'projectId'>): boolean;
/** Cancel only the selected installation versions; preserve all snapshots, memories and history. */
export declare function cancelProjectTeams(state: WorkforceState, input: CancelProjectTeamsInput): {
    runIds: string[];
};
