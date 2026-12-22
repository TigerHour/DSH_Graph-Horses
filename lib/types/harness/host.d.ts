import type { IncomingMessage } from 'node:http';
import type { Context } from '@deepseek-ai/cordis';
import type { WorkforceState } from '../domain/types.js';
import { type RuntimeConfig } from './runtime.js';
import { type AdmitTemporaryConversationEmployeeInput } from '../domain/conversation-employee.js';
export declare const name = "composable-workforce";
export declare const inject: string[];
export interface Config extends Partial<RuntimeConfig> {
    statePath?: string;
    skillsDirectory?: string;
    apiPrefix?: string;
    bootstrapProjectPath?: string;
    /** Additional explicit browser origins for a reverse proxy; no wildcard is supported. */
    allowedOrigins?: string[];
    maxBodyBytes?: number;
}
/** Ephemeral references authorize only a native user message, never create an employee or a Session. */
export declare function createTemporaryEmployeeMentionTickets(options?: {
    now?: () => number;
    token?: () => string;
    capacity?: number;
    ttlMs?: number;
}): {
    issue(target: Omit<AdmitTemporaryConversationEmployeeInput, "turnKey">): {
        marker: string;
    };
    has(sessionId: string, requestText: string): boolean;
    claim(sessionId: string, turnKey: string, requestText: string): {
        input: AdmitTemporaryConversationEmployeeInput;
        requestText: string;
    } | undefined;
    dispose(): void;
};
/** Resolve the same existing instance that read-only temporary admission will reuse. */
export declare function resolveTemporaryEmployeeModel(state: WorkforceState, input: AdmitTemporaryConversationEmployeeInput): import("../domain/types.js").ModelModule | undefined;
/** Runs after the official WebServer admits the request. Desktop's proxy strips Origin.
 * The custom write header requires a browser CORS preflight, which this API never grants.
 * An explicitly supplied Origin or Fetch Metadata must still pass the same-origin fence.
 */
export declare function assertRequestOrigin(req: Pick<IncomingMessage, 'headers' | 'method'>, allowedOrigins: readonly string[]): void;
/** Host routes deliberately reuse the existing Harness web server and credentials/model services. */
export declare function apply(ctx: Context, config?: Config): Promise<void>;
