import type { EmployeeTemplate, TeamTemplate } from '../domain/types.js';
interface TeamSidebarProps {
    teams: TeamTemplate[];
    templates: EmployeeTemplate[];
    query: string;
    activeTeamId?: string;
    reorderDisabled?: boolean;
    onReorder?: (ids: string[]) => Promise<unknown>;
    onSelect: (teamId: string) => boolean;
}
export declare function TeamSidebar({ teams, templates, query, activeTeamId, onSelect, reorderDisabled, onReorder }: TeamSidebarProps): import("react").JSX.Element;
export {};
