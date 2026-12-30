import type { Context } from '@deepseek-ai/cordis';
import type { MainPanelId } from '@deepseek-ai/dsh-client-ui-layout/client';
import './integration.css';
import '../ui/workforce.css';
import '../ui/capability-selector.css';
import '../ui/KnowledgeLibrary.css';
import '../ui/knowledge-graph.css';
export declare const GRAPH_HORSES_PANEL_ID: MainPanelId;
export declare const inject: string[];
/** Library and single-delivery review use distinct public panels. */
export declare function apply(ctx: Context): Promise<void>;
import '../ui/SharedWikiGraph.css';
