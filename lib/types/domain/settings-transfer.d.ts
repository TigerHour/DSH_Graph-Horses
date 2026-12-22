import type { EmployeeTemplate, MutationOptions, TeamTemplate, WorkforceState, WorkflowTemplate } from './types.js';
import type { TransferBundle, TransferKind } from './transfer-types.js';
export type SettingsRoot = EmployeeTemplate | TeamTemplate | WorkflowTemplate;
/** Export the current form, including unsaved imported dependencies, with existing portable redaction. */
export declare function exportSettingsBundle(state: WorkforceState, kind: TransferKind, root: SettingsRoot, stagedBundle?: TransferBundle): TransferBundle;
/** Save transport uses the same strict format but retains valid local project-file declarations. */
export declare function settingsBundleForSave(state: WorkforceState, kind: TransferKind, root: SettingsRoot, stagedBundle?: TransferBundle): TransferBundle;
/** Validate and remap in memory. No state mutation or persistence takes place until explicit Save. */
export declare function prepareSettingsImport(state: WorkforceState, document: unknown, kind: TransferKind, targetId?: string): TransferBundle;
/** Called only inside the store transaction: append fresh dependencies and replace this root together. */
export declare function applySettingsBundle(state: WorkforceState, document: unknown, options?: MutationOptions): SettingsRoot;
