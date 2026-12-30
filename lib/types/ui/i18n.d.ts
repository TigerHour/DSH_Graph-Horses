import { type ReactNode } from 'react';
import type { LocaleRuntime, LocaleSnapshot } from '@deepseek-ai/dsh-client-locale/client';
export type UiLocale = 'zh' | 'en';
export type TranslationValues = Record<string, string | number>;
export type UiTranslate = (message: string, values?: TranslationValues) => string;
export declare const WORKFORCE_LOCALE_NAMESPACE = "composable-workforce";
export declare const englishMessages: Readonly<Record<string, string>>;
export declare const chineseMessages: Readonly<Record<string, string>>;
/** Also used for errors created before the host language changed. Never translate arbitrary document content. */
export declare function translateUiText(message: string, locale: UiLocale, values?: TranslationValues): string;
/** Honor the public host's fallback chain, including third-party language packs. */
export declare function workforceLocale(snapshot: Pick<LocaleSnapshot, 'active' | 'locales'>): UiLocale;
export declare function createWorkforceI18n(runtime: Pick<LocaleRuntime, 'bind' | 'getSnapshot'>): {
    t: UiTranslate;
    errorMessage: (error: unknown) => string;
};
/** Register dictionaries only; this plugin never writes or stores a language preference. */
export declare function registerWorkforceLocales(runtime: Pick<LocaleRuntime, 'register'>): () => void;
interface I18nValue {
    locale: UiLocale;
    t: UiTranslate;
    errorMessage(error: unknown): string;
}
export declare function WorkforceI18nProvider({ runtime, children }: {
    runtime: LocaleRuntime;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function useI18n(): I18nValue;
export {};
