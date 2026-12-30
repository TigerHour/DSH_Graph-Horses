import type { WorkforceState } from '../domain/types.js';
import './getting-started.css';
export declare function showOnFirstVisit(state: WorkforceState): boolean;
/** Ephemeral help only. Opening the guide never creates an employee, task or model request. */
export declare function GettingStarted({ state, initiallyOpen }: {
    state: WorkforceState;
    initiallyOpen: boolean;
}): import("react").JSX.Element;
