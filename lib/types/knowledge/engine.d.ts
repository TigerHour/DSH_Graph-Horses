import type { WorkforceStore } from '../domain/store.js';
import type { ProjectEmployee } from '../domain/types.js';
import { KnowledgeRepository } from './repository.js';
import type { KnowledgeCompiler, KnowledgeInput, KnowledgeSpace } from './types.js';
import type { ContextDocument } from './context.js';
import { type KnowledgeArchivePolicyRequest, type KnowledgeLibraryTarget, type KnowledgeLibraryView, type KnowledgeRemoveRequest, type KnowledgeRemoveResult, type KnowledgeUploadRequest, type KnowledgeUploadResult } from './library-api.js';
import type { WikiLibraryView, WikiRuntime } from './wiki-types.js';
type Library = 'team' | 'employee';
/**
 * Event-driven system librarian. Startup archives historical records without model
 * calls. Exact bundled professional references can publish an initial source-backed
 * graph locally; other C stays pending until an explicit request or source event.
 * No employee, run, session or timer is created.
 */
export declare class KnowledgeEngine {
    private readonly store;
    private readonly repository;
    private readonly compiler;
    private readonly onError;
    private readonly wikiRuntime?;
    private pending;
    private reconcileQueued;
    private readonly archivedPlans;
    private cachedState?;
    private cachedGroups;
    /** A revision is committed atomically; never reuse guards across a state change. */
    private currentState;
    private currentGroups;
    private requestReconcile;
    private started;
    private disposed;
    private closing;
    private stopping?;
    private unsubscribe?;
    private readonly observed;
    private readonly archivePolicies;
    private readonly explicitObserved;
    private readonly checkpoints;
    private readonly checkpointRequested;
    private readonly retry;
    private readonly requested;
    private readonly rebuildRequested;
    private readonly active;
    private readonly scheduled;
    private readonly compilationQueues;
    private readonly failures;
    private readonly ingestionControllers;
    private readonly ingestions;
    private readonly wikiAbort;
    private readonly wikiViews;
    constructor(store: WorkforceStore, repository: KnowledgeRepository, compiler: KnowledgeCompiler, onError: (error: unknown) => void, wikiRuntime?: WikiRuntime | undefined);
    private graphUpgradeRequired;
    start(): Promise<void>;
    private enqueue;
    private report;
    private spaceActive;
    private admittedInputs;
    private signature;
    private cancelStaleCompilation;
    private seedTemplate;
    private retireRemoved;
    private fileVisible;
    private snapshotUnavailable;
    private visibleSources;
    private rawOverview;
    private reconcile;
    /** A bundled reference is initialized once; existing publications and user evidence win. */
    private seedBundledKnowledge;
    private queueCompilation;
    private compileSpace;
    /** Explicitly drain events, including repository sources admitted by the runtime. */
    flush(): Promise<void>;
    dispose(): Promise<void>;
    private employeeSpaces;
    private spaceVisible;
    spacesForEmployee(employee: ProjectEmployee): KnowledgeSpace[];
    private libraryPlan;
    /** Switching admission alone neither schedules compilation nor changes existing evidence. */
    updateArchivePolicy(input: KnowledgeArchivePolicyRequest): Promise<KnowledgeLibraryView>;
    /** Human inspection never starts the business employee or manufactures an employee session. */
    library(target: KnowledgeLibraryTarget): Promise<KnowledgeLibraryView>;
    /** Every view is derived from one already-authorized library, never a project-wide index. */
    libraryWiki(target: KnowledgeLibraryTarget): Promise<WikiLibraryView>;
    upload(input: KnowledgeUploadRequest): Promise<KnowledgeUploadResult>;
    /** Remove an active reference, preserving immutable originals and citation history. */
    remove(input: KnowledgeRemoveRequest): Promise<KnowledgeRemoveResult>;
    private extractUploads;
    libraryDocument(target: KnowledgeLibraryTarget, layer: 'A' | 'B', id: string, version?: number): Promise<unknown>;
    /** Files are supplied only after runtime authorization; batching ends at prepareFor. */
    ingestFor(employee: ProjectEmployee, input: KnowledgeInput): Promise<void>;
    /** Available mode admits local evidence without model work or team-wide model waits. */
    prepareFor(employee: ProjectEmployee, options?: {
        mode?: 'available' | 'compile';
    }): Promise<void>;
    /** Structured inputs for task-specific C selection; never includes raw A/B bodies. */
    overviewDocumentsFor(employee: ProjectEmployee): Promise<ContextDocument[]>;
    overviewFor(employee: ProjectEmployee): Promise<string>;
    readFor(employee: ProjectEmployee, layer: 'A' | 'B', id: string, version?: number, library?: Library): Promise<unknown>;
    searchFor(employee: ProjectEmployee, query: string, layer?: 'A' | 'B'): Promise<Array<{
        library: Library;
        id: string;
        title: string;
        summary: string;
        layer: 'A' | 'B';
        version: number;
    }>>;
}
export {};
