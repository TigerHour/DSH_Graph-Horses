import type { EmployeeModules } from '../domain/types.js';
import type { KnowledgeCompilation, KnowledgeSource } from './types.js';
export declare function softwareKnowledgeSources(role: string): EmployeeModules['knowledge']['sources'];
export declare const softwareTeamKnowledgeDescription: string;
/** Compile only exact bundled definitions. No guessed links, provider call or fabricated project facts.
 * Other plain-text configuration is retained verbatim as reference entries, never inferred as concepts.
 * Uploads/runtime evidence use the normal incremental compiler instead of being silently skipped.
 */
export declare function bundledSoftwareKnowledge(sources: KnowledgeSource[]): KnowledgeCompilation | undefined;
