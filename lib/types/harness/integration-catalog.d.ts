import type { Context } from '@deepseek-ai/cordis';
import type { EmployeeCapabilityCatalog } from '../domain/capability-catalog.js';
type IntegrationCatalog = Pick<EmployeeCapabilityCatalog, 'plugins' | 'mcps' | 'pluginError' | 'mcpError'>;
/** Independent safe projections: one unavailable integration service does not hide the other. */
export declare function listEmployeeIntegrations(ctx: Context, visibleTools: readonly string[]): Promise<IntegrationCatalog>;
export {};
