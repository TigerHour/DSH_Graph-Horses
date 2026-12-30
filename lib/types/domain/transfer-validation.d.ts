import type { TransferBundle } from './transfer-types.js';
/** Parse strictly before using any IDs or committing a domain transaction. */
export declare function parseTransfer(input: unknown): TransferBundle;
export declare function rootName(bundle: TransferBundle): string;
