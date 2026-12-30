import type { SessionEvent } from '@deepseek-ai/dsh-session';
import type { RunUsage, WorkforceRun } from '../domain/types.js';
/** Fold authoritative completed session events; never infer success from model prose. */
export declare function foldRunEvents(events: readonly SessionEvent[]): {
    output: string;
    usage: RunUsage;
    outcome?: string;
    error?: string;
};
export declare function checkTreeBudget(tree: readonly WorkforceRun[], usageForRun: (run: WorkforceRun) => RunUsage | undefined, maximum: number, estimatedInput?: number, outputReserve?: number): void;
