import type { RunAcceptance, RunStatus, RunUsage, WorkforceRun, WorkforceState } from './types.js';
import type { WorkTaskStatus } from '../work/types.js';
import { type ConfirmedItemDeclaration } from './confirmed-items.js';
export interface ConversationWorkflowPerson {
    id: string;
    name: string;
}
export interface ConversationWorkflowDeliverySummary {
    id: string;
    version: number;
    title: string;
    status: RunStatus;
    employeeName: string;
    legacy: boolean;
    stepId?: string;
    stepName?: string;
    sessionId?: string;
    createdAt: string;
    updatedAt: string;
}
export interface ConversationWorkflowDelivery extends ConversationWorkflowDeliverySummary {
    output?: string;
    outputLength?: number;
    outputTruncated?: boolean;
    artifacts: Array<{
        id: string;
        title: string;
        path?: string;
        mediaType?: string;
        content?: string;
        contentLength?: number;
        contentTruncated?: boolean;
    }>;
    acceptance?: RunAcceptance;
    error?: string;
    usage?: RunUsage;
    reviewable: boolean;
    reviewBlockedReason?: string;
}
export interface ConversationWorkflowConfirmedItem extends ConfirmedItemDeclaration {
    sourceArtifactId: string;
    runId: string;
    runVersion: number;
    reviewer: string;
    acceptedAt: string;
}
export interface ConversationWorkflowDetails {
    projectId: string | null;
    projectName?: string;
    sessionId: string;
    revision: number;
    instanceId: string | null;
    instanceVersion?: number;
    name?: string;
    currentStepId?: string;
    /** Reuses this frozen workflow's project-team library; never a template library. */
    projectWiki?: {
        employeeId: string;
        teamId: string;
    };
    steps: Array<{
        id: string;
        name: string;
        status: 'pending' | 'current' | 'completed';
        employeeName?: string;
        onRejectStepId?: string;
    }>;
    selectedStep?: {
        id: string;
        name: string;
        status: 'pending' | 'current' | 'completed';
        instruction: string;
        outputs: string[];
        acceptanceCriteria: string[];
        onRejectStepId: string;
        onRejectStepName: string;
        owner?: ConversationWorkflowPerson;
        roster: Array<ConversationWorkflowPerson & {
            managerId?: string;
            status: string;
        }>;
        latestDelivery?: ConversationWorkflowDelivery;
        /** Effective acceptance evidence, distinct from a newer failed or pending attempt. */
        acceptedDelivery?: ConversationWorkflowDelivery;
        /** Only responsible-owner roots from this frozen step; reading never activates it. */
        history?: ConversationWorkflowDeliverySummary[];
        historyTotal?: number;
        /** Declarations from the effective accepted delivery, not evidence of individual user confirmation. */
        confirmedItems?: ConversationWorkflowConfirmedItem[];
    };
    /** A legacy delivery may be opened even after this conversation explicitly selects “无”. */
    legacyDelivery?: ConversationWorkflowDelivery;
    history: ConversationWorkflowDeliverySummary[];
    historyTotal: number;
    tasks: Array<{
        id: string;
        title: string;
        status: WorkTaskStatus;
        employeeId: string;
        employeeName: string;
        stepId: string;
    }>;
    tasksTotal: number;
    busy?: boolean;
    unavailableReason?: string;
}
export interface ConversationWorkflowReviewInput {
    projectId: string;
    sessionId: string;
    instanceId: string | null;
    instanceVersion?: number;
    stepId?: string;
    runId: string;
    runVersion: number;
    decision: 'accepted' | 'rejected';
    note?: string;
    expectedRevision: number;
}
export interface ConversationWorkflowDetailsSelection {
    stepId?: string;
    runId?: string;
    runVersion?: number;
}
/** Only presentation fields from one frozen workflow and this native conversation's legacy roots. */
export declare function resolveConversationWorkflowDetails(state: WorkforceState, projectId: string, sessionId: string, options?: ConversationWorkflowDetailsSelection & {
    busy?: boolean;
}): ConversationWorkflowDetails;
/** Call immediately before store.reviewRun with the same mandatory revision/version CAS. */
export declare function requireConversationWorkflowReview(state: WorkforceState, input: ConversationWorkflowReviewInput, busy?: boolean): WorkforceRun;
