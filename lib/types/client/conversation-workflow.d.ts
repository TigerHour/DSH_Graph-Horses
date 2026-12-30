/** Presentation-only projection. Host admission and execution stay behind this transport. */
export interface ConversationWorkflowSnapshot {
    projectId?: string;
    /** False excludes workflow UI and mutations while preserving workspace identity. */
    workflowEnabled?: boolean;
    sessionId: string;
    revision: number;
    selection: 'inherit' | 'override';
    workflowTemplateId?: string;
    workflowName?: string;
    instanceVersion?: number;
    currentStepId?: string;
    ownerName?: string;
    unavailableReason?: string;
    /** A standalone employee owner could not yet be handed back to native input. */
    continuationError?: string;
    steps: Array<{
        id: string;
        name: string;
        status: 'pending' | 'current' | 'completed';
        employeeName?: string;
        onRejectStepId?: string;
    }>;
    choices: Array<{
        id: string;
        name: string;
        version: number;
        disabled?: boolean;
        disabledReason?: string;
    }>;
    busy?: boolean;
    /** Shared progress cannot change while another conversation executes this instance. */
    progressBusy?: boolean;
    /** Human-readable preparation/execution feedback for this conversation only. */
    activity?: {
        stage: string;
        label: string;
        since?: string;
    };
}
export interface ConversationWorkflowTransport {
    load(sessionId: string, signal?: AbortSignal): Promise<ConversationWorkflowSnapshot>;
    selectWorkflow(sessionId: string, workflowTemplateId: string | null, snapshot: ConversationWorkflowSnapshot): Promise<unknown>;
    selectStep(sessionId: string, stepId: string, snapshot: ConversationWorkflowSnapshot): Promise<unknown>;
}
export interface ConversationWorkflowClientState {
    snapshot?: ConversationWorkflowSnapshot;
    loading: boolean;
    pending: boolean;
    error?: string;
}
export interface ConversationWorkflowController {
    read(sessionId: string): ConversationWorkflowClientState;
    subscribe(sessionId: string, listener: () => void): () => void;
    refresh(sessionId: string): Promise<void>;
    selectWorkflow(sessionId: string, workflowTemplateId: string | null): Promise<boolean>;
    selectStep(sessionId: string, stepId: string): Promise<boolean>;
    dispose(): void;
}
/** One lifecycle-owned cache for both native slots; polling only covers mounted sessions. */
export declare function createConversationWorkflowController(transport: ConversationWorkflowTransport, options?: {
    pollMs?: number;
}): ConversationWorkflowController;
