import type { WorkforceState } from './types.js';
import type { ImportOptions, ImportPreview, ImportResult, ImportTarget } from './transfer-types.js';
export { MAX_TRANSFER_BYTES } from './transfer-types.js';
export type * from './transfer-types.js';
export { exportBundle } from './transfer-export.js';
export declare function previewImport(state: WorkforceState, document: unknown, target: ImportTarget): ImportPreview;
export declare function existingImportResult(state: WorkforceState, document: unknown, options: ImportOptions): ImportResult | undefined;
export declare function importBundle(state: WorkforceState, document: unknown, options: ImportOptions): ImportResult;
