import type { KnowledgeLibraryTarget, KnowledgeLibraryView } from '../knowledge/library-api.js';
import type { WorkforceClient } from './client.js';
interface SharedWikiGraphProps {
    client: Pick<WorkforceClient, 'knowledgeWiki' | 'knowledgeSource'>;
    target: KnowledgeLibraryTarget;
    library: KnowledgeLibraryView;
    onRebuild?: () => void;
    rebuilding?: boolean;
}
/** The separately licensed Wiki is loaded once per viewer from one shared program URL. */
export declare function SharedWikiGraph({ client, target, library, onRebuild, rebuilding }: SharedWikiGraphProps): import("react").JSX.Element;
export {};
