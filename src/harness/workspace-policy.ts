import { isAbsolute, posix } from 'node:path';
import type { EnvironmentStore, Workspace } from '@deepseek-ai/dsh-workspace';
import type { WorkforceStore } from '../domain/store.js';
import type { WorkforceState } from '../domain/types.js';

type DirectoryReader = Pick<EnvironmentStore, 'mainDirectory'>;
type ProjectWorkspace = Pick<Workspace, 'id' | 'title' | 'defaultEnvironmentId'>;

/** DSH 0.4 owns canonicalization, resource order and each workspace's environment. */
export function workspaceDirectory(workspace: Pick<Workspace, 'defaultEnvironmentId'>, environments: DirectoryReader): string {
  const directory = environments.mainDirectory(workspace.defaultEnvironmentId);
  if (!directory || !isAbsolute(directory)) throw new Error('工作区主目录不可用，请检查 DSH 项目设置');
  return directory;
}

/** Only the main directory controls the Chat policy. Titles and secondary directories never do. */
export function directoryAllowsWorkflows(path: string): boolean {
  const directory = posix.basename(posix.normalize(path.replaceAll('\\', '/')));
  return directory.toLowerCase() !== 'chat';
}

export function conversationWorkflowsEnabled(workspace: Pick<Workspace, 'defaultEnvironmentId'>, environments: DirectoryReader): boolean {
  return directoryAllowsWorkflows(workspaceDirectory(workspace, environments));
}

/**
 * A workspace ID survives a change of main directory. Multiple IDs may now name
 * the same directory. Mirror one registry snapshot atomically, preserving removed
 * projects and their history. The public registry can also retain offline roots.
 */
export function createProjectSync(store: WorkforceStore, registry: {
  list(): readonly ProjectWorkspace[];
  environments: DirectoryReader;
}) {
  const read = () => registry.list().map(workspace => ({
    id: workspace.id, name: workspace.title, rootPath: workspaceDirectory(workspace, registry.environments),
  }));
  type Projects = WorkforceState['projects'];
  const changes = (projects: Projects) => {
    const existing = new Map(projects.map(p => [p.id, p]));
    return read().filter(row => {
      const old = existing.get(row.id);
      return !old || old.name !== row.name || old.rootPath !== row.rootPath;
    });
  };
  return async (): Promise<void> => {
    // The frequent GET /state path needs no write lock or full state snapshot.
    if (!changes(store.listProjects()).length) return;
    await store.transaction(state => {
      const now = new Date().toISOString();
      const existing = new Map(state.projects.map(p => [p.id, p]));
      for (const row of changes(state.projects)) {
        const project = existing.get(row.id);
        if (project) Object.assign(project, row, { updatedAt: now });
        else state.projects.push({ ...row, createdAt: now, updatedAt: now });
      }
      return true;
    }, {}, disk => changes(disk.projects).length ? undefined : true);
  };
}
