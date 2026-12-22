import type { WorkforceRun } from '../domain/types.js';
type Block = {
    readonly reason: string;
};
interface BlockStore {
    getSnapshot(): Block | undefined;
    subscribe(listener: () => void): () => void;
}
interface BlockRegistry {
    set(sessionId: string, block: Block | undefined): void;
    storeFor(sessionId: string): BlockStore;
}
type Delivery = Pick<WorkforceRun, 'sessionId' | 'status' | 'parentRunId' | 'conversationWorkflow' | 'conversationEmployee' | 'workflow' | 'workTaskId'>;
/** Public ComposerBlocks protects a one-shot delivery until its Host owner is released. */
export declare function createEmployeeConversationBlocks(registry: BlockRegistry, reason: () => string, isActive?: () => boolean): {
    hold: (sessionId: string) => void;
    seed: (runs: readonly Delivery[]) => void;
    restore(load: () => Promise<readonly Delivery[]>): Promise<boolean>;
    observe(sessionId: string, employeeSessionOwned: boolean | undefined): void;
    dispose(): void;
};
export {};
