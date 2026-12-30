import type { ConversationEmployeeTransport } from './conversation-employee.js';
type Requester = <T>(path: string, body?: unknown, signal?: AbortSignal) => Promise<T>;
interface ConversationEmployeeTransportOptions {
    beforeSelection?: (sessionId: string) => void;
    onSessionReopened?: (sessionId: string) => void;
}
/** Reads and explicit mutations are separate. Browsing employee cards never starts a model. */
export declare function createConversationEmployeeTransport(request: Requester, options?: ConversationEmployeeTransportOptions): ConversationEmployeeTransport;
export {};
