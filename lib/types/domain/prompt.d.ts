import type { MemoryRecord, ProjectEmployee } from './types.js';
/** Only domain configuration is instruction. Quoted memory remains source data. */
export declare function buildEmployeePrompt(employee: ProjectEmployee, memories?: MemoryRecord[], options?: {
    overviewOnly?: boolean;
}): string;
/** Domain helper for callers that address an employee by stable ID. */
export declare function assertEmployeeInProject(employee: ProjectEmployee, projectId: string): void;
/** Explicit lightweight consultation never promises loaded knowledge or execution. */
export declare function buildEmployeeConsultationPrompt(employee: ProjectEmployee): string;
