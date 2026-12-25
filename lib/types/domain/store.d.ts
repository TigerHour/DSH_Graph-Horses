import { type ReorderLibraryInput } from './library-order.js';
import { type SettingsRoot } from './settings-transfer.js';
import type { ExportSelection, ImportOptions, ImportTarget, ImportPreview, ImportResult, TransferBundle } from './transfer-types.js';
import type { SaveWorkflowTemplateInput, WorkflowTemplate, TeamTemplate } from './types.js';
import { type SelectConversationWorkflowInput, type SelectConversationWorkflowStepInput, type ConversationWorkflowView } from './conversation-workflow.js';
import { type AdmitTemporaryConversationEmployeeInput, type SelectConversationEmployeeInput, type ClearConversationEmployeeInput, type ResolvedConversationEmployee } from './conversation-employee.js';
import type { CancelProjectTeamsInput, ConfigureProjectTeamInput, ProjectTeam, SetProjectTeamKnowledgeInput } from './types.js';
import type { CreateEmployeeInput, CreateProjectEmployeesInput, CreateRunInput, EmployeeTemplate, MemoryRecord, MutationOptions, ProjectEmployee, ReviewRunInput, SaveEmployeeConfigurationInput, SaveMemoryInput, SaveProjectInput, SaveTeamInput, SaveTemplateInput, UpdateEmployeeInput, UpdateRunInput, WorkforceRun, WorkforceState } from './types.js';
export declare class WorkforceStore {
    readonly filePath: string;
    private state;
    private pending;
    private readonly listeners;
    private constructor();
    static open(filePath: string): Promise<WorkforceStore>;
    snapshot(): WorkforceState;
    private serialized?;
    /** A profile owns at most one small, immutable JSON response. Never share mutable snapshots. */
    snapshotJson(): string;
    clearSnapshotJson(): void;
    private replaceState;
    get revision(): number;
    listHandoffSessions(): string[];
    /** A completed standalone root can return to native conversation routing. */
    isDeliverySession(sessionId: string): boolean;
    /** Lookups must not copy every employee, memory and historical run. */
    listMentions(projectId: string, standaloneOnly: boolean): import("./mention-roster.js").MentionRow[];
    listProjects(): WorkforceState['projects'];
    reorderLibrary(input: ReorderLibraryInput, options?: MutationOptions): Promise<void>;
    subscribe(listener: () => void): () => void;
    /** Trusted domain transactions share the same revision check and atomic disk commit. */
    transaction<T>(operation: (state: WorkforceState) => T, options?: Pick<MutationOptions, 'expectedRevision'>, replay?: (state: WorkforceState) => T | undefined): Promise<T>;
    reload(): Promise<WorkforceState>;
    private mutate;
    saveTemplate(input: SaveTemplateInput, options?: MutationOptions): Promise<EmployeeTemplate>;
    /** Persist a role and its selected blueprint membership without partial saves. */
    saveEmployeeConfiguration(input: SaveEmployeeConfigurationInput, options?: MutationOptions): Promise<EmployeeTemplate>;
    archiveTemplate(id: string, options?: MutationOptions): Promise<EmployeeTemplate>;
    saveTeam(input: SaveTeamInput, options?: MutationOptions): Promise<{
        id: string;
        name: string;
        description: string;
        knowledgeEnabled: boolean;
        members: import("./types.js").TeamMember[];
        workflows: import("./types.js").TeamWorkflow[];
        version: number;
        createdAt: string;
        updatedAt: string;
    }>;
    saveWorkflowTemplate(input: SaveWorkflowTemplateInput, options?: MutationOptions): Promise<WorkflowTemplate>;
    deleteWorkflowTemplate(id: string, options?: MutationOptions): Promise<void>;
    bindTeamWorkflow(teamId: string, workflowTemplateId: string, bindings: Record<string, string>, options?: MutationOptions): Promise<TeamTemplate>;
    exportBundle(selection: ExportSelection): TransferBundle;
    saveSettingsBundle(document: unknown, options?: MutationOptions): Promise<SettingsRoot>;
    previewImport(document: unknown, target: ImportTarget): ImportPreview;
    importBundle(document: unknown, input: ImportOptions, options?: MutationOptions): Promise<ImportResult>;
    deleteTeam(id: string, options?: MutationOptions): Promise<void>;
    saveProject(input: SaveProjectInput, options?: MutationOptions): Promise<{
        id: string;
        name: string;
        rootPath: string;
        createdAt: string;
        updatedAt: string;
    }>;
    private addEmployee;
    createEmployee(input: CreateEmployeeInput, options?: MutationOptions): Promise<ProjectEmployee>;
    /** Explicit standalone mention admission; listing templates never creates employees. */
    ensureStandaloneEmployee(input: Pick<CreateEmployeeInput, 'projectId' | 'templateId'>): Promise<ProjectEmployee>;
    /** Explicit binding and optional standalone admission share one atomic commit. */
    setConversationEmployee(input: SelectConversationEmployeeInput, options?: MutationOptions): Promise<ResolvedConversationEmployee>;
    clearConversationEmployee(input: ClearConversationEmployeeInput, options?: MutationOptions): Promise<ResolvedConversationEmployee>;
    admitTemporaryConversationEmployee(input: AdmitTemporaryConversationEmployeeInput): Promise<ResolvedConversationEmployee>;
    /** Confirm the entire staffing draft once; no partial team or global template edit is persisted. */
    createProjectEmployees(input: CreateProjectEmployeesInput, options?: MutationOptions): Promise<ProjectEmployee[]>;
    instantiateTeam(projectId: string, teamTemplateId: string, options?: MutationOptions): Promise<ProjectEmployee[]>;
    configureProjectTeam(input: ConfigureProjectTeamInput, options?: MutationOptions): Promise<ProjectTeam>;
    selectConversationWorkflow(input: SelectConversationWorkflowInput, options?: MutationOptions): Promise<ConversationWorkflowView>;
    selectConversationWorkflowStep(input: SelectConversationWorkflowStepInput, options?: MutationOptions): Promise<ConversationWorkflowView>;
    setProjectTeamKnowledge(input: SetProjectTeamKnowledgeInput): Promise<Pick<ProjectTeam, 'id' | 'knowledgeEnabled' | 'version'>>;
    cancelProjectTeams(input: CancelProjectTeamsInput): Promise<{
        runIds: string[];
    }>;
    updateEmployee(id: string, patch: UpdateEmployeeInput, options?: MutationOptions): Promise<ProjectEmployee>;
    deleteEmployee(id: string, options?: MutationOptions): Promise<void>;
    listMemories(projectId: string, employeeId?: string): MemoryRecord[];
    saveMemory(input: SaveMemoryInput, options?: MutationOptions): Promise<MemoryRecord>;
    deleteMemory(id: string, options?: MutationOptions): Promise<void>;
    createRun(input: CreateRunInput, options?: MutationOptions): Promise<WorkforceRun>;
    updateRun(id: string, input: UpdateRunInput | ((current: Readonly<WorkforceRun>) => UpdateRunInput), options?: MutationOptions): Promise<WorkforceRun>;
    /** Consulting finishes in the native conversation; no artifact review is invented. */
    completeConversationConsultation(id: string, result: Pick<UpdateRunInput, 'output' | 'usage' | 'finishedAt'>): Promise<WorkforceRun>;
    reviewRun(id: string, input: ReviewRunInput, options?: MutationOptions): Promise<WorkforceRun>;
}
