/** Optional declarations inside a delivery snapshot; acceptance is supplied separately by the workflow. */
export declare const CONFIRMED_ITEMS_MEDIA_TYPE = "application/vnd.composable-workforce.confirmed-items+json";
export declare const CONFIRMED_ITEMS_FILE_SUFFIX = ".confirmed-items.json";
export declare const CONFIRMED_ITEMS_LIMITS: {
    readonly documentCharacters: 100000;
    readonly items: 50;
    readonly idCharacters: 120;
    readonly titleCharacters: 240;
    readonly contentCharacters: 20000;
};
export interface ConfirmedItemDeclaration {
    id: string;
    title: string;
    content: string;
}
/** Invalid or oversized declarations remain ordinary readable artifacts, never confirmed items. */
export declare function parseConfirmedItemDeclarations(artifact: {
    mediaType?: string;
    content?: string;
}): ConfirmedItemDeclaration[] | undefined;
