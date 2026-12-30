import type { ProjectWorkflow } from '../domain/types.js';
import type { SaveProjectWorkflowInput, StartWorkflowInput, WorkflowCommandInput, WorkflowPersistence, WorkflowRun } from './types.js';
type WorkflowAction = {
    kind: 'advance' | 'start' | 'cancel';
    id: string;
};
export declare class WorkflowRepository {
    readonly persistence: WorkflowPersistence;
    private readonly now;
    private readonly id;
    constructor(persistence: WorkflowPersistence, now?: () => string, id?: () => string);
    private event;
    private get;
    start(input: StartWorkflowInput): Promise<WorkflowRun>;
    saveDefinition(input: SaveProjectWorkflowInput): Promise<ProjectWorkflow>;
    /** Return work implied by durable state, without emitting writes for idle workflows. */
    actions(allowProject?: (projectId: string) => boolean): WorkflowAction[];
    advance(id: string): Promise<void>;
    control(input: WorkflowCommandInput): Promise<WorkflowRun>;
    /** Called before scheduling after startup. Ambiguous in-flight work is never replayed. */
    recover(): Promise<void>;
}
export {};
