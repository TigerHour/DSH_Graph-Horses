import type { EmployeeModules } from '../domain/types.js';
/** Apply a persisted source removal without discarding unrelated, unsaved employee edits. */
export declare function mergeKnowledgeSourceRemoval(draft: EmployeeModules, previous: EmployeeModules, saved: EmployeeModules): EmployeeModules;
