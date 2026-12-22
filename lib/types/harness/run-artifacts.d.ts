import type { ToolExecution } from '@deepseek-ai/dsh-tools';
import type { PermissionsModule, RunArtifact } from '../domain/types.js';
/** Resolve every existing parent and deny symlinks, including aliases back into the project. */
export declare function resolveProjectPath(rootPath: string, requested: string, permissions: readonly PermissionsModule[], mode: 'read' | 'write'): Promise<string>;
type ArtifactChange = Omit<RunArtifact, 'id' | 'title'> & {
    title?: string;
};
type ArtifactChanges = Map<string, ArtifactChange | null>;
/** Apply on the latest store revision, preserving existing artifact identity and order. */
export declare function applyArtifactChanges(current: readonly RunArtifact[], changes: ArtifactChanges): RunArtifact[];
export declare class ProjectFiles {
    private readonly root;
    private readonly maxFileBytes;
    private readonly authorize;
    constructor(root: string, maxFileBytes: number, authorize: () => void);
    readFile(path: string, signal: AbortSignal): Promise<string>;
    deliver(path: string): Promise<Pick<RunArtifact, 'content' | 'mediaType'>>;
    /** Record real native writes/presentations before the tool settles, not from model prose. */
    nativeChanges(exec: Pick<ToolExecution, 'name' | 'arguments' | 'host'>, value: unknown): Promise<ArtifactChanges>;
    private textArtifactSnapshot;
    /** Historical text is copied at the real tool boundary, with a bounded strict UTF-8 decode. */
    private snapshotArtifact;
}
export {};
