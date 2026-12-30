import type { TeamTemplate, WorkforceState, WorkflowTeamSnapshot } from '../domain/types.js';
export declare function WorkflowTeamPickerDialog({ state, adopted, onClose, onSelect }: {
    state: WorkforceState;
    adopted?: WorkflowTeamSnapshot;
    onClose: () => void;
    onSelect: (team: TeamTemplate) => void;
}): import("react").JSX.Element;
