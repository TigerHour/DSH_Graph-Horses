import type { Context } from '@deepseek-ai/cordis';
import type { Agent, ModelSelection } from '@deepseek-ai/dsh-agent';
import { type StreamChunk, type UserMessage } from '@deepseek-ai/dsh-llm';
import { type SessionEvent } from '@deepseek-ai/dsh-session';
import type { PromptAssembly } from '@deepseek-ai/dsh-system-prompt';
import type { ToolDefinition, ToolDispatchExecution, ToolExecution, ToolExecutionResult } from '@deepseek-ai/dsh-tools';
/** Business ownership for one turn of an existing native conversation. */
export interface NativeWorkflowLease {
    id: string;
    prompt: string;
    /** Stable identity/config scope. No request, run id, timestamp or transient status. */
    contextKey?: string;
    /** Variable step/C knowledge, appended separately from the stable role definition. */
    taskContext?: string;
    model: ModelSelection;
    /** An explicit task-budget reservation; undefined preserves the native output setting. */
    maxTokens?: number;
    tools?: readonly ToolDefinition[];
    /** Explicit consultation: no new tool schemas/catalog, and no tool execution. */
    toolPolicy?: 'consult';
    beforeStep?: (step: NativeConversationStep) => Promise<void>;
    guard?: (execution: ToolExecution) => string | undefined;
    afterTool?: (execution: ToolDispatchExecution, result: ToolExecutionResult) => Promise<void>;
    finish?: (events: readonly SessionEvent[]) => Promise<void>;
    dispose?: () => void | Promise<void>;
    /** Read-only progress observation; the native stream is never intercepted or rewritten. */
    onStreamChunk?: (chunk: StreamChunk) => void;
}
export interface NativeConversationStep {
    agent: Agent;
    messages: UserMessage[];
    turn: number;
    step: number;
    signal: AbortSignal;
    assembly?: PromptAssembly;
}
export interface ConversationWorkflowRuntimeDependencies {
    /** Undefined means the native conversation continues without an employee owner. */
    prepare(agent: Agent, turnKey: string, requestText: string, signal?: AbortSignal, context?: {
        userMessages: readonly UserMessage[];
        modelSelection?: Readonly<ModelSelection>;
    }): Promise<NativeWorkflowLease | undefined>;
    /** Read synchronously before native step preparation captures its route. */
    selectModel?: (agent: Agent, turnKey: string, requestText: string) => {
        model: ModelSelection;
        toolNames?: readonly string[];
        toolPolicy?: 'consult';
    } | undefined;
    /** Stable public contracts; their conditional registrations delegate only to the active lease. */
    tools?: readonly ToolDefinition[];
    /** Generated delivery records retain their own runtime and must never be adopted. */
    isDeliverySession(sessionId: string): boolean;
    /** Synchronous read-only classification allows unload to cancel real pending owners promptly. */
    ownsPendingTurn?: (agent: Agent, requestText?: string) => boolean;
    /** Read-only recognition of an explicit pending temporary target, excluding resident defaults. */
    isTemporaryEmployeeRequest?: (agent: Agent, requestText: string) => boolean;
    /** Public full-event observation seam; production uses the injected Session controller. */
    readEvents?: (agent: Agent, signal?: AbortSignal) => Promise<readonly SessionEvent[]>;
    onError?: (error: unknown) => void;
}
/**
 * Official Agent/prompt/tool waterfalls adapt the current conversation in place.
 * No prompt is resubmitted, no Session is created, and native presets, attachments,
 * history, sandbox and approval policies stay owned by Harness.
 *
 * The native loop captures its model after claiming input, then resolves
 * the scoped tool registry before prompt assembly. Select the route and offer
 * the tool contracts synchronously at that claim. Their handlers require the prepared lease.
 * A guarded public reassembly reads each step's authoritative executor schemas
 * for budgeting without changing the executor-owned tool declarations.
 */
export declare function registerConversationWorkflowRuntime(ctx: Context, deps: ConversationWorkflowRuntimeDependencies): () => Promise<void>;
