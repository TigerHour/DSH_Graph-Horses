import type { EmployeeModelOption } from '../domain/model-catalog.js';
import type { ModelModule } from '../domain/types.js';
import type { WorkforceClient } from './client.js';
interface ModelSelectorProps {
    client: Pick<WorkforceClient, 'listModels'>;
    value: ModelModule;
    onChange: (value: ModelModule) => void;
}
/** Provider and model IDs are opaque strings, so separator-based keys are unsafe. */
export declare function modelOptionValue(model: Pick<EmployeeModelOption, 'provider' | 'model'>): string;
/** A deliberate model change keeps only reasoning settings supported by the new model. */
export declare function selectEmployeeModel(current: ModelModule, selected: EmployeeModelOption): ModelModule;
export declare function ModelSelector({ client, value, onChange }: ModelSelectorProps): import("react").JSX.Element;
export {};
