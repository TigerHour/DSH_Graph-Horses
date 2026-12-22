import type { ConversationEmployeeChoice, ConversationEmployeeMode, ConversationEmployeeView } from '../domain/conversation-employee.js';
export type ConversationEmployeeSnapshot = ConversationEmployeeView;
export interface ConversationEmployeeTransport {
    load(sessionId: string, signal?: AbortSignal): Promise<ConversationEmployeeSnapshot>;
    select(sessionId: string, choice: Pick<ConversationEmployeeChoice, 'kind' | 'id'>, mode: ConversationEmployeeMode, snapshot: ConversationEmployeeSnapshot): Promise<unknown>;
    clear(sessionId: string, snapshot: ConversationEmployeeSnapshot): Promise<unknown>;
}
export interface ConversationEmployeeClientState {
    snapshot?: ConversationEmployeeSnapshot;
    loading: boolean;
    pending: boolean;
    error?: string;
}
export interface ConversationEmployeeController {
    read(sessionId: string): ConversationEmployeeClientState;
    subscribe(sessionId: string, listener: () => void): () => void;
    refresh(sessionId: string): Promise<void>;
    select(sessionId: string, choice: Pick<ConversationEmployeeChoice, 'kind' | 'id'>, mode: ConversationEmployeeMode): Promise<boolean>;
    clear(sessionId: string): Promise<boolean>;
    dispose(): void;
}
/** A resident choice belongs to exactly one native conversation; writes never lock another. */
export declare function createConversationEmployeeController(transport: ConversationEmployeeTransport, options?: {
    pollMs?: number;
}): ConversationEmployeeController;
