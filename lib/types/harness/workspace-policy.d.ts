import type { EnvironmentStore, Workspace } from '@deepseek-ai/dsh-workspace';
import type { WorkforceStore } from '../domain/store.js';
type DirectoryReader = Pick<EnvironmentStore, 'mainDirectory'>;
type ProjectWorkspace = Pick<Workspace, 'id' | 'title' | 'defaultEnvironmentId'>;
/** DSH 0.4 owns canonicalization, resource order and each workspace's environment. */
export declare function workspaceDirectory(workspace: Pick<Workspace, 'defaultEnvironmentId'>, environments: DirectoryReader): string;
/** Only the main directory controls the Chat policy. Titles and secondary directories never do. */
export declare function directoryAllowsWorkflows(path: string): boolean;
export declare function conversationWorkflowsEnabled(workspace: Pick<Workspace, 'defaultEnvironmentId'>, environments: DirectoryReader): boolean;
/**
 * A workspace ID survives a change of main directory. Multiple IDs may now name
 * the same directory. Mirror one registry snapshot atomically, preserving removed
 * projects and their history. The public registry can also retain offline roots.
 */
export declare function createProjectSync(store: WorkforceStore, registry: {
    list(): readonly ProjectWorkspace[];
    environments: DirectoryReader;
}): () => Promise<void>;
export {};
