import type { KnowledgeLibraryView } from '../knowledge/library-api.js';
import type { KnowledgeCitation, KnowledgeEntry, KnowledgeSource } from '../knowledge/types.js';
/** The main graph contains grounded concepts and relations, never invented title links. */
export declare function buildKnowledgeGraph(view: KnowledgeLibraryView, entries: KnowledgeEntry[]): {
    concepts: {
        entryIds: string[];
        id: string;
        name: string;
        kind?: "entity" | "concept";
        summary: string;
        aliases?: string[];
        citations: KnowledgeCitation[];
    }[];
    relations: {
        entryIds: string[];
        id: string;
        sourceId: string;
        targetId: string;
        predicate: string;
        summary?: string;
        basis: "explicit" | "inferred";
        citations: KnowledgeCitation[];
    }[];
    articles: KnowledgeEntry[];
    sources: Map<string, KnowledgeSource>;
};
interface KnowledgeGraphProps {
    view: KnowledgeLibraryView;
    entries: KnowledgeEntry[];
    onEntry: (id: string) => void;
    onSource: (source: KnowledgeSource, citation?: KnowledgeCitation) => void;
    onRebuild?: () => void;
    rebuilding?: boolean;
}
export declare function KnowledgeGraph({ view, entries, onEntry, onSource, onRebuild, rebuilding }: KnowledgeGraphProps): import("react").JSX.Element;
export {};
