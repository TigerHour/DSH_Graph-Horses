import { WorkService } from './service.js';
import type { WorkExecutor } from './types.js';
/** Dispatch is derived from committed state. No model work is performed during migration. */
export declare class WorkEngine {
    readonly service: WorkService;
    private readonly executor;
    private readonly onError;
    private stopped;
    private dirty;
    private unsubscribe?;
    private draining?;
    constructor(service: WorkService, executor: WorkExecutor, onError?: (error: unknown) => void);
    start(): Promise<void>;
    private wake;
    idle(): Promise<void>;
    dispose(): Promise<void>;
}
