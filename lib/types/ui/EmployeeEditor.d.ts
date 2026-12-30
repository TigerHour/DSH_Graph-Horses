import type { EmployeeModules, EmployeeTemplate, ProjectEmployee, SaveEmployeeConfigurationInput, TeamTemplate, WorkforceState } from '../domain/types.js';
import type { TransferBundle } from '../domain/transfer-types.js';
import './employee-editor.css';
import type { WorkforceClient } from './client.js';
export interface EmployeeSave {
    templateId: string;
    name: string;
    description: string;
    modules: EmployeeModules;
    ready: boolean;
    active: boolean;
    managerId: string;
    teamLevel: number;
    baseVersion: number;
    membership?: SaveEmployeeConfigurationInput['membership'];
    settingsBundle?: TransferBundle;
}
interface EmployeeEditorProps {
    client: WorkforceClient;
    record?: EmployeeTemplate | ProjectEmployee;
    isProject: boolean;
    templates: EmployeeTemplate[];
    employees: ProjectEmployee[];
    teams: TeamTemplate[];
    settingsState?: WorkforceState;
    teamId?: string;
    memberId?: string;
    /** The reusable Horse library does not assign a Horse to a single team. */
    standalone?: boolean;
    draftKey?: string;
    busy: boolean;
    unavailable?: boolean;
    onDirty: (dirty: boolean) => void;
    onSave: (input: EmployeeSave) => Promise<boolean>;
    onArchive?: () => Promise<boolean>;
}
export declare function EmployeeEditor({ client, record, isProject, templates, employees, teams, settingsState, teamId, memberId, standalone, draftKey, busy, unavailable, onDirty, onSave, onArchive }: EmployeeEditorProps): import("react").JSX.Element;
export {};
