export { invariant, textField, WorkforceError } from './errors.js';
export { validateWorkflows } from '../workflow/definition.js';
import type { EmployeeModules, WorkforceState } from './types.js';
export declare function validateRelativePath(path: unknown, label?: string): asserts path is string;
export declare function validateModules(value: unknown, ready?: boolean): asserts value is EmployeeModules;
export declare function validateHierarchy(nodes: Array<{
    id: string;
    parent?: string;
}>, label: string): void;
export declare function validateState(value: unknown): asserts value is WorkforceState;
