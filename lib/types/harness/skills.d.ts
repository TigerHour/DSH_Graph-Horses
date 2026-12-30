import type { Context } from '@deepseek-ai/cordis';
import { type SkillViewOptions } from '@deepseek-ai/dsh-skill';
/** Bundled instructions join the native registry; required role skills load once per work order. */
export interface EmployeeSkill {
    id: string;
    name: string;
    description: string;
    content: string;
    path: string;
}
/** Resolve the official model-invocable provider; role preferences never expand tool permissions. */
export declare function resolveEmployeeSkill(ctx: Context, bundled: ReadonlyMap<string, EmployeeSkill>, id: string, cwd: string, signal: AbortSignal, scope?: SkillViewOptions['scope']): Promise<string>;
export declare const BUNDLED_EMPLOYEE_SKILLS: Record<string, string>;
/** Read the package-owned SKILL.md files before publishing the plugin. */
export declare function loadEmployeeSkills(directory: string): Promise<Map<string, EmployeeSkill>>;
/** All registrations are scoped Cordis effects and unwind with the plugin. */
export declare function registerEmployeeSkills(ctx: Context, skills: ReadonlyMap<string, EmployeeSkill>): void;
