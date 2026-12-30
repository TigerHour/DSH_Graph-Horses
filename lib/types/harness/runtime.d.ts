import type { Context } from '@deepseek-ai/cordis';
import { type Agent, type ModelSelection } from '@deepseek-ai/dsh-agent';
import { type ToolDefinition } from '@deepseek-ai/dsh-tools';
import type { WorkforceStore } from '../domain/store.js';
import type { CreateRunInput, ProjectEmployee, WorkforceRun, WorkforceState } from '../domain/types.js';
import { type EmployeeSkill } from './skills.js';
import { type ConversationWorkflowView } from '../domain/conversation-workflow.js';
import { type ResolvedConversationEmployee } from '../domain/conversation-employee.js';
import type { NativeWorkflowLease } from './conversation-workflow-runtime.js';
import type { KnowledgeEngine } from '../knowledge/engine.js';
export { matchesPath } from '../domain/path-policy.js';
export { resolveProjectPath } from './run-artifacts.js';
export { foldRunEvents } from './run-accounting.js';
export type KnowledgeRuntime = Pick<KnowledgeEngine, 'spacesForEmployee' | 'overviewFor' | 'prepareFor' | 'ingestFor' | 'readFor' | 'searchFor'> & Partial<Pick<KnowledgeEngine, 'overviewDocumentsFor'>>;
export interface RuntimeConfig {
    maxSteps: number;
    maxRunMs: number;
    maxTreeRuns: number;
    maxTreeTokens: number;
    maxFileBytes: number;
    knowledgeCMax: number;
    knowledgeBReadMax: number;
    knowledgeBActiveMax: number;
    knowledgeAReadMax: number;
    knowledgeAActiveMax: number;
    knowledgeTotalMax: number;
}
export declare const DEFAULT_RUNTIME_CONFIG: RuntimeConfig;
export interface RunRequest extends CreateRunInput {
    sourceSessionId?: string;
}
export declare const WORKER_TOOLS: readonly ["worker_memory_search", "worker_memory_write", "worker_delegate"];
/** Match the root workflow owner's knowledge authorization before DSH snapshots its first tool step. */
export declare function workflowToolNamesForOwner(names: string[], state: WorkforceState, owner: ProjectEmployee): string[];
/** Owns live execution attempts; long-lived employee IDs remain domain records. */
export declare class WorkforceRuntime {
    private readonly ctx;
    readonly store: WorkforceStore;
    private readonly skills;
    private readonly knowledge?;
    private readonly live;
    private readonly retained;
    private readonly tails;
    private admission;
    private readonly memoryDependencies;
    private readonly sourceSessions;
    private readonly conversationLeases;
    private readonly sessionHandoffs;
    private readonly pendingSessionReopens;
    private stopped;
    readonly config: RuntimeConfig;
    constructor(ctx: Context, store: WorkforceStore, skills: ReadonlyMap<string, EmployeeSkill>, config?: Partial<RuntimeConfig>, knowledge?: KnowledgeRuntime | undefined);
    /** Admit and persist a queued run before starting asynchronous model work. */
    start(input: RunRequest): Promise<WorkforceRun>;
    /** Opening a stopped legacy delivery may hand its owned Agent back to native Session routing. */
    needsCompletedSessionHandoff(sessionId: string): boolean;
    /** Dispose only our completed root capability, then let the official controller resume the same log. */
    handoffCompletedSession(sessionId: string): Promise<boolean>;
    private handoffCompletedSessionWithinAdmission;
    /** Reserve a tracked owner turn without creating, replaying or owning the native Agent. */
    openConversationTurn(agent: Agent, turnKey: string, requestText: string, view: ConversationWorkflowView, signal?: AbortSignal, modelSelection?: Readonly<ModelSelection>): Promise<NativeWorkflowLease>;
    /** Explicit Chat binding adapts this native session, never opens a work-order session. */
    openEmployeeConversationTurn(agent: Agent, turnKey: string, requestText: string, resident: ResolvedConversationEmployee, signal?: AbortSignal, modelSelection?: Readonly<ModelSelection>): Promise<NativeWorkflowLease>;
    private prepareConversationTurn;
    /** Workflow admission has already committed the task and its step in one transaction. */
    startReserved(runId: string): Promise<WorkforceRun>;
    private enqueue;
    /** Admission serializes busy checks and reservation so two trees cannot wait on each other. */
    private admit;
    private schedule;
    /** Wait for an owned execution, primarily for synchronous employee delegation. */
    wait(runId: string): Promise<WorkforceRun>;
    /** Cancel a root and all its active descendant runs. */
    cancel(runId: string): Promise<void>;
    dispose(): Promise<void>;
    private requireRun;
    private currentDirectory;
    private assertConversationDirectory;
    private assertWorkflowProject;
    /** Snapshot and live authority must allow each action throughout the delegation ancestry. */
    private authorities;
    private assertTool;
    private memoryEnabled;
    private markMemoryUsed;
    private assertMemoryDependencies;
    /** Narrow library access by every original and current authority in the task tree. */
    private knowledgeEmployee;
    private delegationPolicy;
    private resolveModel;
    private usageForRun;
    /** Metadata only; repeated stream deltas do not clone state or queue writes. */
    private updateActivity;
    private checkRunLimits;
    private knowledgeLimits;
    private execute;
    private projectRoot;
    private createSkillTool;
    private projectFiles;
    private recordNativeArtifacts;
    /** True only while this runtime owns the session's recorded execution attempt. */
    ownsSession(sessionId: string): boolean;
    /** Stable schemas registered before native step admission; only an active lease supplies execution. */
    conversationToolDefinitions(includeWorkflow?: boolean): ToolDefinition[];
    private createConversationTools;
    private delegate;
    private createTools;
}
