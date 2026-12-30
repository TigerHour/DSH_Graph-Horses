import type { KnowledgeCitation } from './types.js';
export type ContextLayer = 'A' | 'B' | 'C';
export type AActivationReason = 'quote' | 'exact-detail' | 'conflict' | 'verify' | 'missing-evidence' | 'source-comparison' | 'no-wiki';
export declare const A_ACTIVATION_REASONS: readonly AActivationReason[];
export interface ContextDocument {
    layer: ContextLayer;
    id: string;
    library: 'team' | 'employee';
    version: number;
    title: string;
    content: string;
    citations?: KnowledgeCitation[];
    entryIds?: string[];
    provenance?: string;
    verified?: boolean;
}
export interface ContextPiece {
    layer: ContextLayer;
    id: string;
    library: 'team' | 'employee';
    version: number;
    startLine: number;
    endLine: number;
    /** One-based UTF-16 columns; endColumn is exclusive. Present for partial lines. */
    startColumn?: number;
    endColumn?: number;
    text: string;
}
export interface ContextDirectoryEntry {
    layer: ContextLayer;
    id: string;
    library: 'team' | 'employee';
    version: number;
    title?: string;
    citations?: KnowledgeCitation[];
    entryIds?: string[];
    verified?: boolean;
    provenance?: string;
    /** Exact document identity remains readable after active evidence is compacted. */
    contentOmitted?: boolean;
}
export interface ContextCursor {
    layer: ContextLayer;
    id: string;
    library: 'team' | 'employee';
    version: number;
    startLine: number;
    startColumn?: number;
    endLine?: number;
    endColumn?: number;
    query?: string;
}
export interface ContextPacket {
    kind: 'workforce-knowledge-context';
    packetId: string;
    layer: ContextLayer;
    pieces: ContextPiece[];
    directory: ContextDirectoryEntry[];
    metadata: {
        documentCount: number;
        omittedDocumentCount: number;
        omittedMetadata?: boolean;
        navigationOnly?: boolean;
    };
    continuation?: ContextCursor[];
    reason?: AActivationReason;
    truncated: boolean;
    tokenEstimate: number;
    countMode: string;
}
export interface ContextLimits {
    cTarget: number;
    cMax: number;
    bRead: number;
    bActive: number;
    aRead: number;
    aActive: number;
    total: number;
}
export declare const DEFAULT_CONTEXT_LIMITS: Readonly<ContextLimits>;
/** Safe initial bound, NOT an exact model tokenizer. UTF-8 bytes bound byte-based tokenizers. */
export declare const DEFAULT_COUNT_MODE = "utf8-byte-upper-bound";
export type ContextCounter = (serialized: string) => number;
export declare const defaultContextCounter: ContextCounter;
export declare function countContextTokens(value: unknown, counter?: ContextCounter): number;
export declare class ContextBudgetError extends Error {
    readonly code = "KNOWLEDGE_CONTEXT_BUDGET";
    constructor(message?: string);
}
export interface ContextPacketOptions {
    query?: string;
    maxTokens?: number;
    counter?: ContextCounter;
    countMode?: string;
    reason?: AActivationReason;
    startLine?: number;
    endLine?: number;
    startColumn?: number;
    endColumn?: number;
    cursor?: ContextCursor;
    /** Search/navigation documents have no repository-readable body or continuation cursor. */
    navigationOnly?: boolean;
}
/** Extracts original spans only. This never writes or recursively summarizes A, B or C. */
export declare function createContextPacket(documents: ContextDocument[], options?: ContextPacketOptions): ContextPacket;
export interface ContextPoolSnapshot {
    packets: ContextPacket[];
    tokenEstimate: number;
    countMode: string;
    compactedCount: number;
}
export interface ContextPoolOptions {
    counter?: ContextCounter;
    countMode?: string;
}
export declare class KnowledgeContextPool {
    private state;
    private compactedCount;
    readonly limits: ContextLimits;
    private readonly counter;
    private readonly countMode;
    constructor(limits?: Partial<ContextLimits>, options?: ContextPoolOptions);
    private result;
    snapshot(): ContextPoolSnapshot;
    activate(packet: ContextPacket): ContextPoolSnapshot;
}
export declare function createContextPool(limits?: Partial<ContextLimits>, options?: ContextPoolOptions): KnowledgeContextPool;
