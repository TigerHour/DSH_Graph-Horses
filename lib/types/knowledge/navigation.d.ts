import type { KnowledgeCitation, KnowledgeOverview, KnowledgeSnapshot } from './types.js';
export declare function knowledgeSnapshotCitations(snapshot: KnowledgeSnapshot): KnowledgeCitation[];
/** Concepts also provide the agent's bounded C navigation into versioned B articles. */
export declare function knowledgeNavigation(snapshot: KnowledgeSnapshot): KnowledgeOverview[];
