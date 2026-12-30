import type { Context } from '@deepseek-ai/cordis';
import { type SkillLookupOptions } from '@deepseek-ai/dsh-skill';
import { type EmployeeCapabilityCatalog } from '../domain/capability-catalog.js';
/** Read the native default preset without creating a session or installing anything. */
export declare function listEmployeeCapabilities(ctx: Context, options?: SkillLookupOptions): Promise<EmployeeCapabilityCatalog>;
