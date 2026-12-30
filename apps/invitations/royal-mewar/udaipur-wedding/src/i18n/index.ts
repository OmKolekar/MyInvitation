import { DEFAULT_LOCALE, validateLocale, type SupportedLocale } from '@invitation/core-security';
import { EN_DICTIONARY } from './en.ts';
import { HI_DICTIONARY } from './hi.ts';
import { MR_DICTIONARY } from './mr.ts';
import type { LocalizedText, UiDictionary } from './types.ts';

const DICTIONARIES: Record<SupportedLocale, UiDictionary> = {
  mr: MR_DICTIONARY,
  hi: HI_DICTIONARY,
  en: EN_DICTIONARY
};

export function getDictionary(locale: SupportedLocale): UiDictionary {
  const safe = validateLocale(locale);
  return DICTIONARIES[safe] ?? DICTIONARIES[DEFAULT_LOCALE];
}

export function pickText(text: LocalizedText, locale: SupportedLocale): string {
  const safe = validateLocale(locale);
  return text[safe] || text[DEFAULT_LOCALE];
}

export type { LocalizedText, UiDictionary };
