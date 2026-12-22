import type { CreateEmployeeInput, EmployeeTemplate, MutationOptions, ProjectEmployee, WorkforceState } from './types.js';
export type ConversationEmployeeMode = 'consult' | 'execute';
/** Explicit session-local preference. Earlier mentions never create this record. */
export interface ConversationEmployeeBinding {
    sessionId: string;
    projectId: string;
    employeeId: string;
    mode: ConversationEmployeeMode;
    version: number;
    createdAt: string;
    updatedAt: string;
}
/** Historical attempts retain their admission identity after the user exits residency. */
export type ConversationEmployeeRunLink = {
    sessionId: string;
    mode: ConversationEmployeeMode;
    bindingVersion: number;
    invocation?: 'resident';
} | {
    sessionId: string;
    mode: 'execute';
    invocation: 'temporary';
    turnKey: string;
    employeeVersion: number;
};
export type TemporaryConversationEmployeeAdmission = Extract<ConversationEmployeeRunLink, {
    invocation: 'temporary';
}> & {
    employeeId: string;
};
export declare const TEMPORARY_EMPLOYEE_MARKER_PREFIX = "<graph-horses-employee:";
export declare function hasTemporaryEmployeeMentionMarker(text: string): boolean;
export declare function stripTemporaryEmployeeMentionMarker(text: string): string;
export declare function parseTemporaryEmployeeMentionMarker(text: string): {
    token: string;
    marker: string;
    requestText: string;
} | undefined;
export interface AdmitTemporaryConversationEmployeeInput {
    projectId: string;
    sessionId: string;
    turnKey: string;
    employeeId?: string;
    templateId?: string;
    expectedTargetVersion: number;
}
export interface SelectConversationEmployeeInput {
    projectId: string;
    sessionId: string;
    mode: ConversationEmployeeMode;
    employeeId?: string;
    templateId?: string;
}
export interface ClearConversationEmployeeInput {
    projectId: string;
    sessionId: string;
}
export interface EmployeeInfoCard {
    name: string;
    mission: string;
    duties: string[];
    boundaries: string[];
    capabilities: {
        skills: Array<{
            name: string;
            description: string;
            usage: 'required' | 'preferred';
        }>;
        tools: string[];
        plugins: string[];
        mcps: string[];
    };
}
export interface ConversationEmployeeChoice {
    kind: 'employee' | 'template';
    id: string;
    name: string;
    description: string;
    card: EmployeeInfoCard;
}
export interface ResolvedConversationEmployee {
    sessionId: string;
    projectId: string;
    revision: number;
    conversationEmployee: ConversationEmployeeBinding | null;
    /** One explicitly submitted native mention; never a persistent role choice. */
    temporaryEmployee?: TemporaryConversationEmployeeAdmission;
    employee?: ProjectEmployee;
    unavailableReason?: string;
}
export interface TemporaryEmployeeMentionTarget {
    kind: 'employee' | 'template';
    id: string;
    name: string;
    description: string;
    version: number;
}
/** Shared display aliases; raw admission additionally requires a current native human message. */
export declare function temporaryEmployeeMentionAliases(state: WorkforceState, projectId: string): Map<string, TemporaryEmployeeMentionTarget>;
/** A chip has already selected its primary employee by ID; only additional human role mentions are disallowed. */
export declare function assertNoAdditionalTemporaryEmployeeMention(state: WorkforceState, projectId: string, requestText: string): void;
/** Only the Host's current native human message calls this resolver; history/tool text is never an admission source. */
export declare function resolveTemporaryEmployeeMention(state: WorkforceState, projectId: string, requestText: string): TemporaryEmployeeMentionTarget | undefined;
export declare function validateTemporaryEmployeeTurnKey(sessionId: string, turnKey: string): void;
/** A submitted native reference may reuse/create one standalone snapshot without binding a conversation. */
export declare function admitTemporaryConversationEmployee(state: WorkforceState, input: AdmitTemporaryConversationEmployeeInput, createEmployee?: (input: CreateEmployeeInput) => ProjectEmployee): ResolvedConversationEmployee | undefined;
/** Plugin HTTP projection; role internals are never sent as the visible information card. */
export interface ConversationEmployeeView {
    enabled: boolean;
    busy: boolean;
    sessionId: string;
    projectId: string | null;
    revision: number;
    conversationEmployee: ConversationEmployeeBinding | null;
    employee?: EmployeeInfoCard;
    unavailableReason?: string;
    choices: ConversationEmployeeChoice[];
}
export declare function employeeInfoCard(employee: Pick<EmployeeTemplate, 'name' | 'modules'>): EmployeeInfoCard;
export declare function conversationEmployeeChoices(state: WorkforceState, projectId: string): ConversationEmployeeChoice[];
export declare function resolveConversationEmployee(state: WorkforceState, projectId: string, sessionId: string): ResolvedConversationEmployee;
export declare function selectConversationEmployee(state: WorkforceState, input: SelectConversationEmployeeInput, options: MutationOptions, createEmployee: (input: CreateEmployeeInput) => ProjectEmployee): ResolvedConversationEmployee;
export declare function clearConversationEmployee(state: WorkforceState, input: ClearConversationEmployeeInput, options: MutationOptions): ResolvedConversationEmployee;
export declare function validateConversationEmployees(state: WorkforceState): void;
/** Read-only public description; callers validate actual native session ownership. */
export declare function resolveEmployeeInfo(state: WorkforceState, projectId: string, input: {
    employeeId?: string;
    templateId?: string;
}): EmployeeInfoCard;
