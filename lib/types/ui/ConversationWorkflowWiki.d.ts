import type { KnowledgeLibraryTarget } from '../knowledge/library-api.js';
import type { WorkforceClient } from './client.js';
import './conversation-workflow-wiki.css';
export type ConversationWorkflowWikiClient = Pick<WorkforceClient, 'knowledgeLibrary' | 'knowledgeWiki' | 'knowledgeSource'>;
interface Props {
    client: ConversationWorkflowWikiClient;
    target: KnowledgeLibraryTarget;
}
/** Read the existing team library. This view never schedules compilation or alters sources. */
export declare function ConversationWorkflowWiki({ client, target }: Props): import("react").JSX.Element;
export {};
