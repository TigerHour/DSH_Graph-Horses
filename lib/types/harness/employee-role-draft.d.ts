import type { Context } from '@deepseek-ai/cordis';
import type { EmployeeRoleDraftInput, EmployeeRoleDraftResult } from '../domain/employee-role.js';
export interface EmployeeRoleDraftLimits {
    maxConcurrent: number;
    timeoutMs: number;
    maxOutputBytes: number;
}
export interface EmployeeRoleDrafter {
    generate(input: EmployeeRoleDraftInput, signal?: AbortSignal): Promise<EmployeeRoleDraftResult>;
    dispose(): void;
}
/** Official one-shot LLM API only; no store, native Session, employee run or tool grant. */
export declare function createEmployeeRoleDrafter(ctx: Context, limits?: Partial<EmployeeRoleDraftLimits>): EmployeeRoleDrafter;
