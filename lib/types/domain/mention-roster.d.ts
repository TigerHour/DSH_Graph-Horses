import type { ProjectEmployee, WorkforceState } from './types.js';
/** Detached strings only. No task history, permissions, knowledge, or role configuration. */
export interface MentionRow {
    kind: 'employee' | 'template';
    id: string;
    projectId: string;
    name: string;
    alias: string;
    templateName: string;
    description: string;
    value: string;
    standaloneOnly: boolean;
}
export declare function employeeAliases(employees: readonly ProjectEmployee[]): Map<string, ProjectEmployee>;
export declare function mentionRoster(state: WorkforceState, projectId: string, standaloneOnly: boolean): MentionRow[];
