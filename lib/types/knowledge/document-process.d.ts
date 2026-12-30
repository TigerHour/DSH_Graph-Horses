import { type ChildProcess } from 'node:child_process';
type Format = 'pdf' | 'docx';
type Limits = {
    maxFileBytes: number;
    maxReadingBytes: number;
    parseTimeoutMs: number;
};
type Reading = {
    text: string;
    warnings: string[];
    pageCount?: number;
};
export declare function parseDocument(format: Format, bytes: Buffer, limits: Limits, signal?: AbortSignal): Promise<Reading>;
/** Do not publish a reply sent just before an abnormal exit. Always reap the child. */
export declare function collectDocument(child: ChildProcess, format: Format, bytes: Buffer, limits: Limits, signal?: AbortSignal): Promise<Reading>;
export {};
