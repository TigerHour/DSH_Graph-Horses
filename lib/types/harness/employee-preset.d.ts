import type { Context } from '@deepseek-ai/cordis';
import type { Agent } from '@deepseek-ai/dsh-agent';
import type { SandboxMode } from '@deepseek-ai/dsh-sandbox';
import { type ApprovalPolicy } from '@deepseek-ai/dsh-user-approval';
export interface NativeEmployeeContext {
    sourceAgent?: Agent;
    presetId?: string;
    permission?: string;
    sandbox?: SandboxMode;
    approval?: ApprovalPolicy;
}
/** Read policy facts only; never restore, own, delete or replay a source conversation. */
export declare function readNativeEmployeeContext(ctx: Context, sourceSessionId: string | undefined, signal: AbortSignal): Promise<NativeEmployeeContext>;
/** Native owners write the new session's facts; Auto identity and admission are preserved. */
export declare function applyNativeEmployeeContext(ctx: Context, agentCtx: Context, agent: Agent, state: NativeEmployeeContext): Promise<void>;
