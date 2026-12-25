import { Icon } from './icons.js';
export declare function EmptyState({ title, description, icon }: {
    title: string;
    description?: string;
    icon?: Parameters<typeof Icon>[0]['name'];
}): import("react").JSX.Element;
