/** Public navigation facts, separated from host admission and React component lifetime. */
export interface ConversationReopenNavigation {
    isCurrentConversation(sessionId: string): boolean;
    isConversationVisible(): boolean;
    beginNavigation(): AbortSignal;
    reloadBlockReason(sessionId: string): string | undefined;
    /** Refresh the native Client generation after persisting this same selected identity. */
    reloadSession(sessionId: string): void;
}
export declare function createConversationReopenNavigation(navigation: ConversationReopenNavigation): {
    beforeSelection(sessionId: string): void;
    onSessionReopened: (sessionId: string) => void;
    read(sessionId: string): string | undefined;
    subscribe(listener: () => void): () => void;
    retry(sessionId: string): void;
    dispose(): void;
};
export type ConversationReopenRecovery = Pick<ReturnType<typeof createConversationReopenNavigation>, 'read' | 'subscribe' | 'retry'>;
