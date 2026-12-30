import type { WorkforceState } from '../domain/types.js';
import type { WorkforceClient } from './client.js';
export interface WorkforcePanelProps {
    client: WorkforceClient;
    initialSnapshot?: WorkforceState;
    showHeader?: boolean;
    templateSection: 'horses' | 'teams';
    onDirtyChange?: (dirty: boolean) => void;
    onStateChange?: (state: WorkforceState) => void;
}
export declare function WorkforcePanel({ client, initialSnapshot, showHeader, templateSection, onDirtyChange, onStateChange }: WorkforcePanelProps): import("react").JSX.Element;
