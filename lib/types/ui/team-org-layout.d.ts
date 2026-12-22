import type { TeamHierarchyNode } from '../domain/team-hierarchy.js';
export declare const TEAM_ORG_CARD_WIDTH = 184;
export declare const TEAM_ORG_CARD_HEIGHT = 88;
export interface TeamOrgTransform {
    x: number;
    y: number;
    scale: number;
}
export interface TeamOrgExtent {
    width: number;
    height: number;
}
export interface TeamOrgPosition {
    node: TeamHierarchyNode;
    x: number;
    y: number;
}
/** Arrange complete subtrees without overlapping cards, including multiple roots. */
export declare function layoutTeamHierarchy(roots: TeamHierarchyNode[]): {
    width: number;
    height: number;
    nodes: TeamOrgPosition[];
    edges: string[];
};
/** Largest centered scale that keeps the full chart inside the visible viewport. */
export declare function fitTeamOrgChart(chart: TeamOrgExtent, viewport: TeamOrgExtent): TeamOrgTransform;
/** Zoom about the pointer, so the person under the cursor does not drift. */
export declare function zoomTeamOrgChart(view: TeamOrgTransform, factor: number, x: number, y: number, fitScale: number): TeamOrgTransform;
