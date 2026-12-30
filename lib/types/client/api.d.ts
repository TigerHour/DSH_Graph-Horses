import type { WorkforceClient } from '../ui/client.js';
import type { WorkforceRun } from '../domain/types.js';
import type { EmployeeMentionRunInput, EmployeeMentionTicketInput } from './mentions.js';
export declare const API_PREFIX = "/digital-workers/api";
/** Same-origin API only. Error text is rendered by React, never inserted as HTML. */
export declare function request<T>(path: string, body?: unknown, signal?: AbortSignal): Promise<T>;
/** Stop both handoff retries and delayed session navigation on client unload. */
export declare function waitForRetry(delayMs: number, signal: AbortSignal): Promise<void>;
export declare function readHandoffSessions(signal: AbortSignal): Promise<string[]>;
/** Build the panel transport over the same durable host used by @ submissions. */
export declare function createWorkforceClient(options?: {
    onChange?: () => void;
    onOpenNativePlugins?: (bundleName?: string) => void;
}): WorkforceClient;
export declare function startEmployeeRun(input: EmployeeMentionRunInput): Promise<WorkforceRun>;
export declare function issueEmployeeMentionTicket(input: EmployeeMentionTicketInput, signal: AbortSignal): Promise<{
    marker: string;
}>;
