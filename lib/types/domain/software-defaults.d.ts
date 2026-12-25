import type { EmployeeModules, EmployeeTemplate, TeamTemplate, WorkflowTemplate } from './types.js';
/** Package-owned defaults only. Existing profiles are never silently reseeded. */
export declare function createSoftwareDefaults(now: string, architect: EmployeeTemplate, teamId: string): {
    templates: {
        id: string;
        name: string;
        description: string;
        version: number;
        status: "ready";
        modules: EmployeeModules;
        createdAt: string;
        updatedAt: string;
    }[];
    teams: TeamTemplate[];
    workflowTemplates: WorkflowTemplate[];
};
