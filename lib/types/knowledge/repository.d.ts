import type { KnowledgeCompilation, KnowledgeCompilationAttempt, KnowledgeCompilationTrace, KnowledgeInput, KnowledgeSnapshot, KnowledgeSource, KnowledgeSourceIdentity, KnowledgeSpace } from './types.js';
import type { WikiLibraryView } from './wiki-types.js';
import { type KnowledgeArchivePolicy, type KnowledgeArchivePolicyChange } from './archive-policy.js';
type WriteGuard = () => boolean;
export declare const knowledgeRootFor: (statePath: string) => string;
export declare function knowledgeSourceFingerprint(sources: readonly KnowledgeSourceIdentity[]): string;
/** File storage owned only by this plugin. Model-authored knowledge is never an acceptance decision. */
export declare class KnowledgeRepository {
    readonly rootPath: string;
    private readonly employeeLocations;
    constructor(rootPath: string);
    private spacePath;
    private employeeTeam;
    /** Reject links in every managed component, including final files, before IO. */
    private safe;
    private directory;
    private json;
    private write;
    private writeText;
    private root;
    ensure(space: KnowledgeSpace): Promise<void>;
    /** One immutable accounting record per completed attempt; never stores model/user text. */
    recordCompilationAttempt(space: KnowledgeSpace, input: KnowledgeCompilationAttempt): Promise<void>;
    /** Bounded view of this one already-authorized library, newest completions first. */
    compilationAttempts(space: KnowledgeSpace, limit?: number): Promise<KnowledgeCompilationAttempt[]>;
    compilationTrace(space: KnowledgeSpace, version: number): Promise<KnowledgeCompilationTrace | undefined>;
    /** Missing policy preserves historical admission defaults without creating a file. */
    archivePolicy(space: KnowledgeSpace): Promise<KnowledgeArchivePolicy>;
    /** Independent libraries use independent CAS versions, coordinated by the owned-root mutex. */
    updateArchivePolicy(space: KnowledgeSpace, change: KnowledgeArchivePolicyChange, canWrite?: WriteGuard): Promise<KnowledgeArchivePolicy>;
    /** Rebuild a safe, human-readable category projection without moving canonical A/B/C files. */
    syncCategoryDirectories(space: KnowledgeSpace, canWrite?: WriteGuard): Promise<void>;
    /** Remove only the recognized old derived index, never unknown files or canonical history. */
    private cleanLegacyCategoryProjections;
    private seedMarker;
    isSeeded(space: KnowledgeSpace): Promise<boolean>;
    /** Mark even an empty initial copy so later template edits cannot silently seed an existing project. */
    markSeeded(space: KnowledgeSpace, from: {
        teamId: string;
        version: number;
    }, canWrite?: WriteGuard): Promise<void>;
    /** A root mutex also coordinates independent instances and CLI processes. No model work runs under it. */
    private locked;
    private index;
    private nextVersion;
    ingest(space: KnowledgeSpace, input: KnowledgeInput, canWrite?: WriteGuard): Promise<KnowledgeSource>;
    /** Original bytes remain immutable inside this plugin's owned cleanup boundary. */
    preserveOriginal(space: KnowledgeSpace, fileName: string, bytes: Uint8Array, canWrite?: WriteGuard): Promise<NonNullable<KnowledgeInput['original']>>;
    original(space: KnowledgeSpace, storageId: string): Promise<Buffer>;
    /** Withdraw active material without deleting the source versions needed for an audit. */
    retire(space: KnowledgeSpace, id: string, canWrite?: WriteGuard, expectedVersion?: number): Promise<void>;
    /** Roll back a withdrawn reference only if no newer writer has already restored it. */
    restoreActive(space: KnowledgeSpace, id: string, version: number, canWrite?: WriteGuard): Promise<void>;
    private source;
    sources(space: KnowledgeSpace): Promise<KnowledgeSource[]>;
    fingerprint(space: KnowledgeSpace): Promise<string>;
    private manifest;
    snapshot(space: KnowledgeSpace): Promise<KnowledgeSnapshot | undefined>;
    /** Adopt an exact old publication without a model call or a new knowledge version. */
    checkpointSourceManifest(space: KnowledgeSpace, expectedSourceFingerprint: string, canWrite?: WriteGuard): Promise<void>;
    publish(space: KnowledgeSpace, compilation: KnowledgeCompilation, expectedSourceFingerprint: string, signal?: AbortSignal, expectedSnapshotVersion?: number | null): Promise<KnowledgeSnapshot>;
    /** Only data projections live in a knowledge space; the shared program stays in the package. */
    publishWikiProjection(space: KnowledgeSpace, view: Omit<WikiLibraryView, 'status'>, sourceFingerprint: string, canWrite?: WriteGuard, activeFingerprint?: string): Promise<void>;
    read(space: KnowledgeSpace, layer: 'A' | 'B', id: string, version?: number): Promise<unknown>;
    overview(space: KnowledgeSpace): Promise<string>;
}
export {};
