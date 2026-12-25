import type { ConversationWorkflowTransport } from './conversation-workflow.js';
type WorkflowRequester = <T>(path: string, body?: unknown, signal?: AbortSignal) => Promise<T>;
interface ConversationWorkflowTransportOptions {
    beforeSelection?: (sessionId: string) => void;
    onSessionReopened?: (sessionId: string) => void;
    onEmployeeSessionOwner?: (sessionId: string, owned: boolean | undefined) => void;
}
/** Keep the full host projection private so admission submits the exact previewed versions. */
export declare function createConversationWorkflowTransport(request: WorkflowRequester, options?: ConversationWorkflowTransportOptions): {
    transport: ConversationWorkflowTransport;
    dispose(): void;
};
export {};
