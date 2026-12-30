import type { WorkforceState } from './types.js';
export type LibraryKind = 'employee' | 'team' | 'workflow';
export interface ReorderLibraryInput {
    kind: LibraryKind;
    orderedIds: string[];
}
/** A filtered list may reorder its occupied slots without moving hidden records. */
export declare function mergeVisibleOrder(allIds: string[], visibleIds: string[]): string[];
/** Reordering changes presentation only: identities, versions and snapshots stay intact. */
export declare function reorderLibrary(state: WorkforceState, input: ReorderLibraryInput): void;
