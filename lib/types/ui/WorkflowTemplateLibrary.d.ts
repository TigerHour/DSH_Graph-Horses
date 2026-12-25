import type { WorkforceState } from '../domain/types.js';
import type { WorkforceClient } from './client.js';
import './team-editor.css';
import './workflow-template-editor.css';
interface Props {
    client: WorkforceClient;
    state: WorkforceState;
    onReload: () => Promise<unknown>;
    onDirtyChange: (dirty: boolean) => void;
}
export declare function WorkflowTemplateLibrary({ client, state, onReload, onDirtyChange }: Props): import("react").JSX.Element;
export {};
