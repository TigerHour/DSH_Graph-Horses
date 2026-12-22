import type { WikiRuntime } from './wiki-types.js';
export interface WikiRuntimeOptions {
    enginePath?: string;
    timeoutMs?: number;
    nodePath?: string;
}
export declare const LLM_WIKI_ENGINE: {
    name: "llm_wiki";
    version: string;
    revision: string;
};
/** One package-level program shared by all authorized spaces; no upstream imports. */
export declare function createWikiRuntime(options?: WikiRuntimeOptions): WikiRuntime;
