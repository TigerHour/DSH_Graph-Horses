export declare class WorkforceError extends Error {
    readonly code: 'VALIDATION' | 'NOT_FOUND' | 'CONFLICT' | 'FORBIDDEN' | 'STORE_BUSY' | 'INVALID_STATE';
    constructor(code: 'VALIDATION' | 'NOT_FOUND' | 'CONFLICT' | 'FORBIDDEN' | 'STORE_BUSY' | 'INVALID_STATE', message: string);
}
export declare function invariant(condition: unknown, message: string): asserts condition;
export declare function textField(value: unknown, label: string, allowEmpty?: boolean): asserts value is string;
