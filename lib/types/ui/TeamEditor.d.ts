import type { EmployeeTemplate, TeamMember, TeamTemplate, TeamWorkflow, WorkforceState } from '../domain/types.js';
import type { TransferBundle } from '../domain/transfer-types.js';
import './team-editor.css';
interface TeamEditorProps {
    team?: TeamTemplate;
    templates: EmployeeTemplate[];
    settingsState?: WorkforceState;
    busy: boolean;
    unavailable?: boolean;
    onDirty: (dirty: boolean) => void;
    onSelectMember: (memberId: string) => void;
    onAddEmployee: () => void;
    onSave: (name: string, description: string, members: TeamMember[], baseVersion: number, workflows: TeamWorkflow[], knowledgeEnabled: boolean, settingsBundle?: TransferBundle) => Promise<boolean>;
    onDelete?: () => Promise<void>;
}
export declare function TeamEditor({ team, templates, settingsState, busy, unavailable, onDirty, onSave, onDelete }: TeamEditorProps): import("react").JSX.Element;
export {};
