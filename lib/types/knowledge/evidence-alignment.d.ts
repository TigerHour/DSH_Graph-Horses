import type { KnowledgeCitation, KnowledgeCompilation, KnowledgeSource } from './types.js';
export interface GraphEvidenceAlignmentIssue {
    itemType: 'concept' | 'relation';
    itemId: string;
    label: string;
    citation: KnowledgeCitation;
    entryIds: string[];
    knowledgeReferences: Array<{
        entryId: string;
        citations: KnowledgeCitation[];
    }>;
}
/** A narrowly repairable containment error; invalid A evidence is never repairable here. */
export declare function graphEvidenceAlignmentIssues(compilation: KnowledgeCompilation, sources: KnowledgeSource[], retained: KnowledgeCompilation): GraphEvidenceAlignmentIssue[];
/** A correction may align evidence, but may not erase graph items or rewrite semantics. */
export declare function assertEvidenceAlignmentRepairScope(original: KnowledgeCompilation, repaired: KnowledgeCompilation): void;
