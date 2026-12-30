import type { EmployeeModules, WorkforceState } from './types.js';
export declare const ARCHITECT_TEMPLATE_ID = "employee-template-architect";
export declare const SOFTWARE_TEAM_ID = "team-template-software";
/** A new role adds no preferences; native DSH still supplies its normal tools and policy. */
export declare function createBlankModules(): EmployeeModules;
export declare function createArchitectModules(): EmployeeModules;
export declare function createSeedState(now?: string): WorkforceState;
