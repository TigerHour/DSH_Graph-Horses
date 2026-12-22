import type { TeamMember, TeamWorkflow } from './types.js';
/** Edit only a team draft; installed project snapshots and global workflows are independent. */
export declare function removeTeamMember(members: readonly TeamMember[], workflows: readonly TeamWorkflow[], memberId: string, replacementMemberId?: string): {
    members: TeamMember[];
    workflows: TeamWorkflow[];
};
