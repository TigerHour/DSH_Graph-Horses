import { WorkflowRepository } from './repository.js';
import type { WorkflowExecutor } from './types.js';
/** One scheduler per persistence writer. Committed state is its only source of truth. */
export declare class WorkflowEngine {
    readonly repository: WorkflowRepository;
    private readonly executor;
    private readonly onError;
    private readonly allowProject?;
    private unsubscribe?;
    private dirty;
    private stopped;
    private draining?;
    private retryTimer?;
    constructor(repository: WorkflowRepository, executor: WorkflowExecutor, onError: (error: unknown) => void, allowProject?: ((projectId: string) => boolean) | undefined);
    start(): Promise<void>;
    private wake;
    idle(): Promise<void>;
    dispose(): Promise<void>;
}
