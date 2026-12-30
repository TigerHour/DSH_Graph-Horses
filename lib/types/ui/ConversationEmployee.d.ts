import { type KeyboardEvent } from 'react';
import type { ConversationEmployeeController, ConversationEmployeeSnapshot } from '../client/conversation-employee.js';
import './conversation-employee.css';
export interface ConversationEmployeeProps {
    sessionId: string;
    controller: ConversationEmployeeController;
}
interface MenuProps {
    snapshot: ConversationEmployeeSnapshot;
    active: number;
    pending: boolean;
    menuId: string;
    error?: string;
    listRef?: React.Ref<HTMLDivElement>;
    onActive(index: number): void;
    onChoose(index: number): void;
    onKeys(event: KeyboardEvent<HTMLDivElement>): void;
    onRefresh(): void;
}
/** A compact list: choosing an employee establishes explicit conversation residency. */
export declare function ConversationEmployeeMenu({ snapshot, active, pending, menuId, error, listRef, onActive, onChoose, onKeys, onRefresh }: MenuProps): import("react").JSX.Element;
/** Public header.utilities slot, aligned with the project contact row using read-only geometry. */
export declare function ConversationEmployee({ sessionId, controller }: ConversationEmployeeProps): import("react").JSX.Element | null;
export {};
