import type { WorkforceClient } from './client.js';
import './workforce.css';
import './graph-horses.css';
export interface WorkforceWorkspaceProps {
    client: WorkforceClient;
}
/** Main-area page mounted only through the public Harness global panel slot. */
export declare function WorkforceWorkspace({ client }: WorkforceWorkspaceProps): import("react").JSX.Element;
