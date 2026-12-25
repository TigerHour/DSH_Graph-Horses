import type { InputTriggerSource } from '@deepseek-ai/dsh-client-ui-input-trigger/client';
import type { UserTextRule } from '@deepseek-ai/dsh-client-ui-conversation/client';
import type { WorkforceRun } from '../domain/types.js';
import type { MentionRow as MentionTarget } from '../domain/mention-roster.js';
export type EmployeeMentionRunInput = {
    projectId: string;
    request: string;
    sourceSessionId: string;
} & ({
    employeeId: string;
    templateId?: never;
} | {
    templateId: string;
    employeeId?: never;
});
export interface MentionDependencies {
    roster(sessionId: string, signal: AbortSignal): Promise<MentionTarget[]>;
    run(input: EmployeeMentionRunInput): Promise<WorkforceRun>;
    onStarted(run: WorkforceRun): void;
    issueMentionTicket?(input: EmployeeMentionTicketInput, signal: AbortSignal): Promise<{
        marker: string;
    }>;
    translate?(message: string, values?: Record<string, string | number>): string;
    translateError?(error: unknown): string;
}
export type EmployeeMentionTicketInput = {
    sessionId: string;
} & ({
    employeeId: string;
    templateId?: never;
} | {
    templateId: string;
    employeeId?: never;
});
/** Official display-only user-text transform; original durable messages are preserved. */
export declare const employeeMentionMarkerDisplayRule: UserTextRule;
/** Native InputTriggerSource: leading @ dispatches a project employee, or a
 * standalone Chat library role only after its command is explicitly submitted.
 * Source: packages/client/ui-input-trigger/src/types.ts at the supported Harness revision.
 */
export declare function createEmployeeMentionSource(deps: MentionDependencies): InputTriggerSource;
