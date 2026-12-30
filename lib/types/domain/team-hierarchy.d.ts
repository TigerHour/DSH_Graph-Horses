import type { TeamMember } from './types.js';
export interface TeamHierarchyNode {
    member: TeamMember;
    level: number;
    children: TeamHierarchyNode[];
}
/**
 * Derives display levels from reporting relationships without changing members.
 * Missing managers and self references become roots. A cycle is broken at its
 * first member in input order, so unfinished drafts can still be displayed.
 */
export declare function buildTeamHierarchy(members: readonly TeamMember[]): TeamHierarchyNode[];
/** Roots are level 1; an unknown member has level 0. */
export declare function getTeamMemberLevel(members: readonly TeamMember[], memberId: string): number;
/** Excludes self and descendants; a selected level limits managers to the preceding level. */
export declare function getEligibleTeamManagers(members: readonly TeamMember[], memberId: string, selectedLevel?: number): TeamMember[];
/** Offers every level that can be reached through a valid manager, including the root level. */
export declare function getSelectableTeamLevels(members: readonly TeamMember[], memberId: string): number[];
export type TeamDropPosition = 'before' | 'inside' | 'after';
/** Moves a whole subtree; member array order controls sibling order in both views. */
export declare function moveTeamMember(members: readonly TeamMember[], memberId: string, targetId: string | undefined, position: TeamDropPosition): TeamMember[] | null;
