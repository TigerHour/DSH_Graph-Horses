import type { RunUsage } from '../domain/types.js';
/** Usage fields are disjoint; missing reports are not zero-cost calls. */
export declare function ModelUsage({ usage, title }: {
    usage?: Partial<RunUsage>;
    title?: string;
}): import("react").JSX.Element | null;
