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
/** Public ComposerBlocks protects a one-shot delivery until its Host owner is released. */
export declare function createEmployeeConversationBlocks(registry: BlockRegistry, reason: () => string, isActive?: () => boolean): {
    hold: (sessionId: string) => void;
    seed: (ids: readonly string[]) => void;
    restore(load: () => Promise<readonly string[]>): Promise<boolean>;
    observe(sessionId: string, employeeSessionOwned: boolean | undefined): void;
    dispose(): void;
};
export {};
