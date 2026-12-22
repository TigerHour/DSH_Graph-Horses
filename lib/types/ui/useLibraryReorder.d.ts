import { type ButtonHTMLAttributes } from 'react';
import './library-reorder.css';
/** Shared mouse drag and keyboard ordering for root library rows only. */
export declare function useLibraryReorder(ids: string[], disabled: boolean, onReorder: (ids: string[]) => Promise<unknown>): {
    rowProps: (id: string) => ButtonHTMLAttributes<HTMLButtonElement> & {
        "data-library-order-id": string;
        "data-library-order-group": string;
        "data-library-movable": boolean;
    };
    announcement: string;
};
