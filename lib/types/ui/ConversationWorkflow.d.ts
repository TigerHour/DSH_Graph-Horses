import type { ConversationWorkflowController } from '../client/conversation-workflow.js';
import type { ConversationReopenRecovery } from '../client/conversation-workflow-reopen.js';
import type { ConversationWorkflowDetailsClient } from '../client/conversation-workflow-details.js';
import './conversation-workflow.css';
import './conversation-workflow-graph.css';
export interface ConversationWorkflowProps {
    sessionId: string;
    controller: ConversationWorkflowController;
    recovery?: ConversationReopenRecovery;
    detailsClient?: ConversationWorkflowDetailsClient;
    onOpenSession?: (sessionId: string) => void;
}
/** Native input.left contribution. Its entire menu is plugin-owned. */
export declare function ConversationWorkflowPicker(props: ConversationWorkflowProps): import("react").JSX.Element | null;
/** Official header.utilities contribution; step state comes only from persisted progress. */
export declare function ConversationWorkflowSteps(props: ConversationWorkflowProps): import("react").JSX.Element | null;
