import type { WorkforceState } from './types.js';
export declare const activeProjectTeams: (state: WorkforceState, projectId: string) => import("./types.js").ProjectTeam[];
/** History stays addressable while cancelled installations leave the working roster. */
export declare function projectEmployees(state: WorkforceState, projectId: string): import("./types.js").ProjectEmployee[];
