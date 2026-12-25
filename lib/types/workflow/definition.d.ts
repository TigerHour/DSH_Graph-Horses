export declare function validateWorkflows(value: unknown, assigneeKey: 'memberId' | 'employeeId', assignees: Set<string>): void;
/** Rebuild local step identities and all rejection links together when copying a flow. */
export declare function remapWorkflowStepIds<T extends {
    id: string;
    onRejectStepId?: string;
}>(steps: T[], fresh: () => string): T[];
