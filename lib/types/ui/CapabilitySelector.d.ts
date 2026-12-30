import type { EmployeeIntegrationOption, EmployeeSkillOption, EmployeeToolOption } from '../domain/capability-catalog.js';
import type { CapabilityReference, EmployeeModules } from '../domain/types.js';
import type { WorkforceClient } from './client.js';
/** Skill routing is independent from native tool availability and permissions. */
export declare function selectSkillUsage(modules: EmployeeModules, skill: EmployeeSkillOption, usage?: 'required' | 'preferred'): EmployeeModules;
/** Saved labels may be old aliases; the DSH catalog remains the naming authority. */
export declare function resolveSelectedSkillName(skill: Pick<CapabilityReference, 'id'>, skills?: readonly EmployeeSkillOption[]): string;
/** Retained for legacy preferences; the page now selects packages and MCP servers. */
export declare function selectPreferredTool(modules: EmployeeModules, tool: EmployeeToolOption, selected: boolean): EmployeeModules;
export declare function selectPreferredIntegration(modules: EmployeeModules, kind: 'plugins' | 'mcps', option: EmployeeIntegrationOption, selected: boolean): EmployeeModules;
/** References only; installation and connection settings remain in DSH. */
export declare function CapabilitySelector({ client, projectId, modules, onChange }: {
    client: WorkforceClient;
    projectId?: string;
    modules: EmployeeModules;
    onChange: (modules: EmployeeModules) => void;
}): import("react").JSX.Element;
