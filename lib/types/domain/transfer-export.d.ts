import type { WorkforceState } from './types.js';
import type { ExportSelection, TransferBundle } from './transfer-types.js';
export declare function exportBundle(state: WorkforceState, selection: ExportSelection, options?: {
    portable?: boolean;
}): TransferBundle;
