import type { EmployeeTemplate, TeamTemplate, WorkforceState, WorkflowTemplate } from '../domain/types.js';
import { type TransferBundle, type TransferKind } from '../domain/transfer-types.js';
import './object-settings-transfer.css';
interface Props {
    state: WorkforceState;
    kind: TransferKind;
    root: EmployeeTemplate | TeamTemplate | WorkflowTemplate;
    stagedBundle?: TransferBundle;
    disabled?: boolean;
    onImport: (bundle: TransferBundle) => void;
    onBusyChange?: (busy: boolean) => void;
}
export declare function ObjectSettingsTransfer({ state, kind, root, stagedBundle, disabled, onImport, onBusyChange }: Props): import("react").JSX.Element;
export {};
