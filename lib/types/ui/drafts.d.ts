export declare function readUiDraft<T>(key: string): T | undefined;
export declare function writeUiDraft<T>(key: string, value: T): void;
export declare function activateUiDraft(key: string): void;
export declare function removeUiDraft(key: string): void;
export declare function discardActiveUiDraft(): void;
/** Called by the public plugin disposal effect, together with UI subscription cleanup. */
export declare function clearWorkforceDrafts(): void;
