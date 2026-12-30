import type { WorkflowTemplate } from '../domain/types.js';
import './workflow-diagram.css';
/** Sequence and explicit rework routes share a responsive, non-clipping canvas. */
export declare function WorkflowDiagram({ steps, roles, onSelect }: Pick<WorkflowTemplate, 'steps' | 'roles'> & {
    onSelect: (index: number) => void;
}): import("react").JSX.Element;
