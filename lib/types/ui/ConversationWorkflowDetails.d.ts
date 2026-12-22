import type { ConversationWorkflowDetailsClient } from '../client/conversation-workflow-details.js';
import './conversation-workflow.css';
import './conversation-workflow-details.css';
interface Props {
    sessionId: string;
    client: ConversationWorkflowDetailsClient;
    onClose(): void;
    initialRunId?: string;
    onChanged(): Promise<void>;
    onActivate(stepId: string): Promise<boolean>;
    onOpenSession?(sessionId: string): void;
}
/** Inspecting a step or a delivery never changes the workflow's active owner or progress. */
export declare function ConversationWorkflowDetails(props: Props): import("react").JSX.Element;
export {};
