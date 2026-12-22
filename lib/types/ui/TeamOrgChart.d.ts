import type { EmployeeTemplate, TeamMember } from '../domain/types.js';
import './team-org-chart.css';
export declare function TeamOrgChart({ members, templates, selectedMemberId, onSelect, readOnly }: {
    members: TeamMember[];
    templates: EmployeeTemplate[];
    selectedMemberId?: string;
    onSelect?: (memberId: string) => void;
    readOnly?: boolean;
}): import("react").JSX.Element;
