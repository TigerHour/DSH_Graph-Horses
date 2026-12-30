import type { WorkforceClient } from './client.js';
import './execution-review.css';
export interface ProjectExecutionReviewProps {
    client: WorkforceClient;
    projectId: string;
    initialRunId: string;
    onClose: () => void;
    onOpenSession?: (sessionId: string) => void;
}
/** A delivery entry opens one attempt, never the removed project workspace. */
export declare function ProjectExecutionReview({ client, projectId, initialRunId, onClose, onOpenSession }: ProjectExecutionReviewProps): import("react").JSX.Element;
