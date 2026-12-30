import type { CreateEmployeeInput, ProjectEmployee, ProjectWorkflow, WorkforceRun, WorkforceState } from './types.js';
export interface ConversationWorkflowRunLink {
    instanceId: string;
    stepId: string;
}
export interface ConversationWorkflowCompletion {
    stepId: string;
    runId: string;
    acceptedAt: string;
    invalidatedAt?: string;
    invalidationReason?: string;
}
export interface ConversationWorkflowInstance {
    id: string;
    projectId: string;
    workflowTemplateId: string;
    workflowTemplateVersion: number;
    sourceTeamId: string;
    sourceTeamVersion: number;
    projectTeamId: string;
    workflowId: string;
    currentStepId?: string;
    completions: ConversationWorkflowCompletion[];
    version: number;
    createdAt: string;
    updatedAt: string;
    /** Library definition is canonical; project records retain only bindings, progress and history. */
    definitionSource?: 'library';
}
export interface ConversationWorkflowState {
    instances: ConversationWorkflowInstance[];
    /** Set only by the first non-null choice in a project. Later choices are local overrides. */
    defaults: Array<{
        projectId: string;
        instanceId: string;
    }>;
    /** A null instance is explicit “无”; choices made before the first project default are unified on that first choice. */
    selections: Array<{
        projectId: string;
        sessionId: string;
        instanceId: string | null;
    }>;
}
export interface SelectConversationWorkflowInput {
    projectId: string;
    sessionId: string;
    workflowTemplateId: string | null;
    workflowTemplateVersion?: number;
    templateVersions?: Record<string, number>;
}
export interface SelectConversationWorkflowStepInput {
    projectId: string;
    sessionId: string;
    stepId: string;
    instanceVersion: number;
}
export interface ConversationWorkflowChoice {
    id: string;
    name: string;
    version: number;
    installed: boolean;
    available: boolean;
    unavailableReason?: string;
    templateVersions: Record<string, number>;
}
export interface ConversationWorkflowView {
    projectId: string;
    sessionId: string;
    selection: 'inherit' | 'override';
    instanceId: string | null;
    instanceVersion?: number;
    workflowTemplateId?: string;
    workflowTemplateVersion?: number;
    name?: string;
    projectTeamId?: string;
    workflowId?: string;
    currentStepId?: string;
    steps: Array<ProjectWorkflow['steps'][number] & {
        status: 'pending' | 'current' | 'completed';
    }>;
    owner?: ProjectEmployee;
    activeEmployeeIds: string[];
    relatedOwnerIds: string[];
    choices: ConversationWorkflowChoice[];
    unavailableReason?: string;
}
export declare function conversationWorkflowChoices(state: WorkforceState, projectId: string): ConversationWorkflowChoice[];
export declare function conversationWorkflowLibraryNeedsSync(state: WorkforceState): boolean;
/** One atomic definition update serves the library and all project references. Never replays work. */
export declare function synchronizeConversationWorkflowLibrary(state: WorkforceState, createEmployee: (input: CreateEmployeeInput, teamId: string) => ProjectEmployee): void;
/** Projection is the only source of chat routing and of the gray/white/blue step strip. */
export declare function resolveConversationWorkflow(state: WorkforceState, projectId: string, sessionId: string): ConversationWorkflowView;
export declare function selectConversationWorkflow(state: WorkforceState, input: SelectConversationWorkflowInput, createEmployee: (input: CreateEmployeeInput, teamId: string) => ProjectEmployee): ConversationWorkflowView;
export declare function selectConversationWorkflowStep(state: WorkforceState, input: SelectConversationWorkflowStepInput): ConversationWorkflowView;
/** Validate before reserving a model run; link identity cannot be supplied as a grant. */
export declare function validateConversationWorkflowRun(state: WorkforceState, input: {
    projectId: string;
    employeeId: string;
    parentRunId?: string;
    conversationWorkflow?: ConversationWorkflowRunLink;
}): void;
/** Only a trusted accepted owner delivery can whiten a step. Selecting a step never does. */
export declare function reviewConversationWorkflowRun(state: WorkforceState, run: WorkforceRun): void;
export declare function validateConversationWorkflows(state: WorkforceState): void;
