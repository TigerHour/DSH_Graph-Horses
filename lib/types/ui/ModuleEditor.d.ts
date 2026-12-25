import type { ReactNode } from 'react';
import type { EmployeeModules, EmployeeTemplate } from '../domain/types.js';
import type { KnowledgeLibraryTarget, KnowledgeRemoveResult } from '../knowledge/library-api.js';
import type { IconName } from './icons.js';
import type { WorkforceClient } from './client.js';
export type ModuleKey = 'responsibilities' | 'model' | 'capabilities' | 'knowledge';
export declare const MODULES: {
    key: ModuleKey;
    label: string;
    description: string;
    icon: IconName;
}[];
export declare function ModuleEditor({ activeModule, modules, onChange, client, projectId, knowledgeTarget, employeeVersion, onSourceRemoved, responsibilitiesAction }: {
    activeModule: ModuleKey;
    modules: EmployeeModules;
    onChange: (modules: EmployeeModules) => void;
    templates?: EmployeeTemplate[];
    currentTemplateId?: string;
    client: WorkforceClient;
    projectId?: string;
    knowledgeTarget?: KnowledgeLibraryTarget;
    employeeVersion?: number;
    onSourceRemoved?: (result: KnowledgeRemoveResult) => void;
    responsibilitiesAction?: ReactNode;
}): import("react").JSX.Element;
/** Informational completeness, never a replacement for server-side validation. */
export declare function moduleReady(key: ModuleKey, modules: EmployeeModules): boolean;
