import type { EmployeeModules } from '../domain/types.js';
import { type KnowledgeLibraryTarget, type KnowledgeLibraryView, type KnowledgeRemoveResult, type KnowledgeSourceCategory } from '../knowledge/library-api.js';
import type { KnowledgeEntry, KnowledgeSource } from '../knowledge/types.js';
import type { WorkforceClient } from './client.js';
/** Filters B by its actual A citations; a category is not inferred from model-written titles. */
export declare function filterKnowledgeEntries(view: KnowledgeLibraryView, query: string, category?: KnowledgeSourceCategory): KnowledgeEntry[];
export declare function professionalKnowledgeSources(view: Pick<KnowledgeLibraryView, 'sources'>): KnowledgeSource[];
/** Keep exact cross-category citations visible without showing unrelated materials. */
export declare function filterKnowledgeGraphSources(view: Pick<KnowledgeLibraryView, 'sources'>, entries: KnowledgeEntry[], category?: KnowledgeSourceCategory): KnowledgeSource[];
interface KnowledgeLibraryProps {
    client: WorkforceClient;
    target?: KnowledgeLibraryTarget;
    modules: EmployeeModules;
    onChange: (modules: EmployeeModules) => void;
    onSourceRemoved?: (result: KnowledgeRemoveResult) => void;
    employeeVersion?: number;
}
export declare function KnowledgeLibrary({ client, target, onSourceRemoved, employeeVersion }: KnowledgeLibraryProps): import("react").JSX.Element;
/** A bounded ledger of reported calls, separate from user-facing business answers. */
export declare function KnowledgeCompilationUsage({ view }: {
    view: KnowledgeLibraryView;
}): import("react").JSX.Element | null;
export declare function KnowledgeArchiveSwitch({ label, enabled, pending, disabled, unavailable, onChange }: {
    label: string;
    enabled: boolean;
    pending: boolean;
    disabled: boolean;
    unavailable?: string;
    onChange: () => void;
}): import("react").JSX.Element;
/** Render useful Wiki Markdown as React nodes. Source HTML is always ordinary text. */
export declare function KnowledgeMarkdown({ content }: {
    content: string;
}): import("react").JSX.Element;
export declare function validateKnowledgeFiles(files: Array<{
    name: string;
    size: number;
}>, view: Pick<KnowledgeLibraryView, 'supportedExtensions' | 'maxFileBytes' | 'maxUploadBytes'>, t?: (key: string, values?: Record<string, string | number>) => string): string | undefined;
export {};
