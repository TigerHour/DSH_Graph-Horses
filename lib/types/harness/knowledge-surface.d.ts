import type { Message, ToolSchema } from '@deepseek-ai/dsh-llm';
import type { Session, SessionEvent } from '@deepseek-ai/dsh-session';
import { ContextBudgetError, type ContextCounter, type ContextLimits, type ContextPacket } from '../knowledge/context.js';
export interface KnowledgeSurfaceOptions {
    /** Native Agent pressure/overflow recovery owns the full request window; enforce only plugin ABC pools here. */
    nativeContextManagement?: boolean;
    /** Captured official session/event notifications, including prior replacements. */
    events?: readonly SessionEvent[];
    contextWindow?: number;
    outputReserve?: number;
    headroom?: number;
    /** Current assembled system text, including C. Replaces the logged system for measurement. */
    systemText?: string;
    tools?: readonly ToolSchema[];
    /** Admitted by the loop after pre-step, so not present in the session surface yet. */
    pendingMessages?: readonly Message[];
    pendingText?: string;
    counter?: ContextCounter;
    countMode?: string;
}
export interface KnowledgeSurfaceUsage {
    cTokens: number;
    bTokens: number;
    aTokens: number;
    totalTokens: number;
    requestTokens: number;
    replaced: number;
    countMode: string;
    contextWindow: number;
    contextWindowKnown: boolean;
    outputReserve: number;
    headroom: number;
    knowledgeLimit: number;
    requestBudgetOwner: 'plugin' | 'native';
}
export declare class KnowledgeContextBudgetError extends ContextBudgetError {
    constructor(message?: string);
}
/**
 * Bound knowledge on the official model surface using logged, replayable replacements.
 * The archive, original tool events, non-knowledge messages, and message identities remain intact.
 */
export declare function compactKnowledgeSurface(session: Session, overview: ContextPacket | undefined, limits: ContextLimits, options?: KnowledgeSurfaceOptions): KnowledgeSurfaceUsage;
