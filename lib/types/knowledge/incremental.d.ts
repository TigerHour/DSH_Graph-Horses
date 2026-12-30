import type { KnowledgeCompilation, KnowledgeEntry, KnowledgeRelation, KnowledgeSnapshot, KnowledgeSource, KnowledgeSourceIdentity } from './types.js';
export interface KnowledgeDependencySource {
    id: string;
    version: number;
    title: string;
    /** Source nature is preserved for conflict review; verification is not authorization. */
    category: NonNullable<KnowledgeSource['category']>;
    provenance: string;
    verified: boolean;
    lineCount: number;
    excerpts: Array<{
        startLine: number;
        endLine: number;
        text: string;
    }>;
}
export interface KnowledgeConceptAnchor {
    id: string;
    name: string;
    kind?: 'entity' | 'concept';
    aliases?: string[];
}
export interface IncrementalKnowledgePlan {
    changedSources: KnowledgeSource[];
    removedSourceIds: string[];
    /** Whole obsolete objects, never old prose with its citations clipped away. */
    affected: KnowledgeCompilation;
    retained: KnowledgeCompilation;
    dependencySources: KnowledgeDependencySource[];
    anchors: KnowledgeConceptAnchor[];
    relatedEntries: Array<Pick<KnowledgeEntry, 'id' | 'title' | 'citations'>>;
    relatedRelations: Array<Pick<KnowledgeRelation, 'id' | 'sourceId' | 'targetId' | 'predicate' | 'basis'>>;
    sourceManifest: KnowledgeSourceIdentity[];
    sourceFingerprint: string;
    baseVersion?: number;
    needsModel: boolean;
}
/** Source-level delta with a transitive, evidence-bound invalidation frontier. */
export declare function planIncrementalKnowledge(sources: KnowledgeSource[], previous?: KnowledgeSnapshot): IncrementalKnowledgePlan;
/** Merge a bounded patch; retained prose and evidence can never be rewritten by the model. */
export declare function mergeIncrementalKnowledge(plan: IncrementalKnowledgePlan, delta: KnowledgeCompilation): KnowledgeCompilation;
