import type { WorkflowTemplate } from '../domain/types.js';
type Steps = WorkflowTemplate['steps'];
export interface WorkflowDiagramNode {
    index: number;
    row: number;
    x: number;
    y: number;
    width: number;
    height: number;
}
export interface WorkflowDiagramReturn {
    source: number;
    target: number;
    path: string;
    label: {
        x: number;
        y: number;
    };
}
/** Allocate row tracks and exterior lanes before placing any nodes.
 * Every return has its own row track, including distinct arrival/departure tracks.
 * Incomplete snake rows stay at the preceding row's turning edge.
 */
export declare function workflowDiagramLayout(steps: Steps, availableWidth: number): {
    width: number;
    height: number;
    columns: number;
    nodeWidth: number;
    nodes: WorkflowDiagramNode[];
    forwardEdges: string[];
    returnEdges: WorkflowDiagramReturn[];
};
export {};
