import type { Context } from '@deepseek-ai/cordis';
import type { EmployeeModelCatalog } from '../domain/model-catalog.js';
/**
 * Read the public Model Controller catalog without opening a Session or invoking
 * a model. The service resolves the current LLM registry on every read, so model
 * settings and account changes are reflected on the next selector refresh.
 *
 * Deliberately whitelist presentation fields. Provider failures can include
 * sensitive transport details and are never copied into this browser DTO.
 */
export declare function listEmployeeModels(ctx: Context): Promise<EmployeeModelCatalog>;
