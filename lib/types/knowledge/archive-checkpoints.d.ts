import type { WorkforceState } from '../domain/types.js';
import type { KnowledgeInput, KnowledgeSpace } from './types.js';
/** A checkpoint is a business stage, independent of native Session/Turn activity. */
export declare function knowledgeArchiveCheckpointEntries(state: WorkforceState, space: KnowledgeSpace, memberIds: string[]): Array<[string, string]>;
/** Paid synthesis follows explicit acceptance, not each failed/cancelled chat turn. */
export declare function knowledgeCompilationCheckpointEntries(state: WorkforceState, space: KnowledgeSpace, memberIds: string[]): Array<[string, string]>;
export declare function knowledgeArchiveCheckpoint(state: WorkforceState, space: KnowledgeSpace, memberIds: string[]): string;
/** Explicit admissions bypass automatic archive scheduling, never authorization. */
export declare function isExplicitKnowledgeInput(input: KnowledgeInput): boolean;
