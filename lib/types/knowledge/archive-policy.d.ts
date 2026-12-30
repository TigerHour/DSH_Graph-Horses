export declare const AUTO_ARCHIVE_CATEGORIES: readonly ["task-evidence", "incident/reflection-proposal", "environment/constraint"];
export type AutoArchiveCategory = typeof AUTO_ARCHIVE_CATEGORIES[number];
/** Per-library admission switches; existing evidence and knowledge remain readable. */
export interface KnowledgeArchivePolicy {
    schemaVersion: 1;
    version: number;
    categories: Record<AutoArchiveCategory, boolean>;
}
export interface KnowledgeArchivePolicyChange {
    category: AutoArchiveCategory;
    enabled: boolean;
    expectedVersion: number;
}
export declare function defaultKnowledgeArchivePolicy(): KnowledgeArchivePolicy;
export declare function isAutoArchiveCategory(value: unknown): value is AutoArchiveCategory;
export declare function validateKnowledgeArchivePolicyChange(value: unknown): asserts value is KnowledgeArchivePolicyChange;
export declare function validateKnowledgeArchivePolicy(value: unknown): KnowledgeArchivePolicy;
