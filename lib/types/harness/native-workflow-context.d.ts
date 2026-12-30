import { type ContextSnapshotSection, type UserMessage } from '@deepseek-ai/dsh-llm';
import type { Session, SessionEvent } from '@deepseek-ai/dsh-session';
export declare const WORKFLOW_ROLE_CONTEXT = "composable-workforce:conversation-workflow";
export declare const WORKFLOW_TASK_SOURCE = "composable-workforce-task-context";
declare module '@deepseek-ai/dsh-llm/types' {
    interface MessageSourceMap {
        'composable-workforce-task-context': {
            kind: 'composable-workforce-task-context';
            form: 'snapshot';
            sections: readonly ContextSnapshotSection[];
            roleVersion: string;
            version: string;
        };
    }
}
export interface WorkflowContextDefinition {
    version: string;
    text: string;
}
/** Content identity has no turn id, timestamp, user question or other volatile field. */
export declare function workflowContextDefinition(text: string, scope?: string): WorkflowContextDefinition | undefined;
/**
 * DSH retains prior snapshots to preserve its append-only cached prefix. Keep a
 * full stable definition once, then reference it; rehydrate after native compaction.
 */
export declare function retainedWorkflowRole(session: Session, definition?: WorkflowContextDefinition): string;
/** Variable task/C knowledge is a separate native user snapshot, never a rewritten system prompt. */
export declare function pendingWorkflowTask(session: Session, role: WorkflowContextDefinition | undefined, definition?: WorkflowContextDefinition): UserMessage | undefined;
/**
 * Retire only attributed plugin contributions through the public Session surface
 * replacement protocol. Originals remain in the audit log. Role/knowledge changes
 * can invalidate the old prefix; unchanged turns do not rewrite any retained node.
 * Native policy, other producers, user text and answers are preserved. Only this
 * plugin's paired memory-tool results retire with their employee/knowledge scope.
 */
export declare function retireWorkflowContexts(session: Session, events: readonly SessionEvent[], role?: WorkflowContextDefinition, task?: WorkflowContextDefinition): number;
