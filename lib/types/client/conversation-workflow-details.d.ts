import type { ConversationWorkflowDetails, ConversationWorkflowDetailsSelection, ConversationWorkflowReviewInput } from '../domain/conversation-workflow-details.js';
import type { WorkforceClient } from '../ui/client.js';
export type ConversationWorkflowWikiClient = Pick<WorkforceClient, 'knowledgeLibrary' | 'knowledgeWiki' | 'knowledgeSource'>;
export interface ConversationWorkflowDetailsClient {
    projectWikiClient?: ConversationWorkflowWikiClient;
    load(sessionId: string, selection?: ConversationWorkflowDetailsSelection, signal?: AbortSignal): Promise<ConversationWorkflowDetails>;
    review(input: ConversationWorkflowReviewInput): Promise<ConversationWorkflowDetails>;
}
export declare function createConversationWorkflowDetailsClient(request: <T>(path: string, body?: unknown, signal?: AbortSignal) => Promise<T>, projectWikiClient?: ConversationWorkflowWikiClient): ConversationWorkflowDetailsClient;
