import type { ProjectWorkState, WorkAction, WorkCommandOptions, WorkCommandResult, WorkPersistence } from './types.js';
export type WorkEngineAction = {
    kind: 'dispatch' | 'reconcile' | 'start' | 'cancel';
    id: string;
};
/** Commands, reservations and reviews commit through the existing single atomic store writer. */
export declare class WorkService {
    readonly persistence: WorkPersistence;
    private readonly config;
    private readonly now;
    private readonly id;
    constructor(persistence: WorkPersistence, config?: {
        maxConcurrent?: number;
    }, now?: () => string, id?: () => string);
    snapshot(): ProjectWorkState;
    private touch;
    private recordReview;
    private event;
    private project;
    private getTask;
    private outputRefs;
    private refsCurrent;
    private eligible;
    private invalidate;
    private appendRevision;
    private placeholder;
    command(action: WorkAction | string, payload: unknown, options?: WorkCommandOptions): Promise<WorkCommandResult>;
    private saveBrief;
    private saveTask;
    private saveDeliverable;
    private reviewDeliverable;
    private reviewTask;
    private taskControl;
    private projectControl;
    private materialize;
    private reserve;
    private buildRequest;
    actions(): WorkEngineAction[];
    dispatch(projectId: string): Promise<void>;
    reconcile(taskId: string): Promise<void>;
    failAttempt(runId: string, error: unknown): Promise<void>;
    /** Restart is an explicit human checkpoint: never replay ambiguous model work or auto-start new work. */
    recover(): Promise<void>;
}
