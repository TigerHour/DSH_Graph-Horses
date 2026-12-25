import { type KnowledgeSourceCategory } from './library-api.js';
import type { KnowledgeInput } from './types.js';
export declare const KNOWLEDGE_UPLOAD_LIMITS: {
    readonly maxFileBytes: 6291456;
    readonly maxUploadBytes: 12582912;
    readonly maxFiles: 8;
    readonly maxReadingBytes: 2000000;
    readonly parseTimeoutMs: 30000;
};
export declare const KNOWLEDGE_UPLOAD_EXTENSIONS: readonly [".txt", ".md", ".markdown", ".json", ".csv", ".yaml", ".yml", ".log", ".pdf", ".docx"];
export interface PreparedKnowledgeUpload {
    name: string;
    bytes: Buffer;
    content: string;
    category: KnowledgeSourceCategory;
    hash: string;
    extraction?: KnowledgeInput['extraction'];
}
/** Validate the entire batch before any originals are stored or parsers are started. */
export declare function prepareKnowledgeUploads(files: unknown): PreparedKnowledgeUpload[];
/** Isolated bounded parsing owns no sessions, tools or project writes. Wait for child exit before accepting a result. */
export declare function extractKnowledgeUpload(file: PreparedKnowledgeUpload, signal?: AbortSignal): Promise<PreparedKnowledgeUpload>;
