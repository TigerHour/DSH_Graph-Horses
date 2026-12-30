import type { WorkforceState, WorkflowTemplate } from '../domain/types.js';
import './workflow-template-editor.css';
export declare function WorkflowTeamBindingDialog({ workflow, state, busy, onClose, onBind }: {
    workflow: WorkflowTemplate;
    state: WorkforceState;
    busy: boolean;
    onClose: () => void;
    onBind: (teamId: string, bindings: Record<string, string>) => Promise<boolean>;
}): import("react").JSX.Element;
