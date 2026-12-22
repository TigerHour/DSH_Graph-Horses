import type { CSSProperties } from 'react';
export type IconName = 'people' | 'person' | 'plus' | 'close' | 'chevron' | 'check' | 'search' | 'settings' | 'briefcase' | 'layers' | 'model' | 'memory' | 'shield' | 'network' | 'delivery' | 'arrow' | 'external' | 'trash' | 'archive' | 'clock' | 'play' | 'refresh' | 'edit' | 'folder';
export declare function Icon({ name, size, className, style }: {
    name: IconName;
    size?: number;
    className?: string;
    style?: CSSProperties;
}): import("react").JSX.Element;
