import type { ReactNode } from 'react';
export declare function Field({ label, labelAction, hint, children, className, literalLabel }: {
    label: string;
    labelAction?: ReactNode;
    hint?: string;
    children: ReactNode;
    className?: string;
    literalLabel?: boolean;
}): import("react").JSX.Element;
export declare function TextField({ label, labelAction, value, onChange, hint, placeholder, multiline, rows }: {
    label: string;
    labelAction?: ReactNode;
    value: string;
    onChange: (value: string) => void;
    hint?: string;
    placeholder?: string;
    multiline?: boolean;
    rows?: number;
}): import("react").JSX.Element;
export declare function StringList({ label, values, onChange, hint, placeholder, addLabel }: {
    label: string;
    values: string[];
    onChange: (values: string[]) => void;
    hint?: string;
    placeholder?: string;
    addLabel?: string;
}): import("react").JSX.Element;
export declare function Toggle({ label, checked, onChange, hint, disabled }: {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    hint?: string;
    disabled?: boolean;
}): import("react").JSX.Element;
export declare function SelectField({ label, value, onChange, children, hint, disabled, literalLabel }: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    children: ReactNode;
    hint?: string;
    disabled?: boolean;
    literalLabel?: boolean;
}): import("react").JSX.Element;
export declare function NumberField({ label, value, onChange, min, max, hint }: {
    label: string;
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    hint?: string;
}): import("react").JSX.Element;
