import { useCallback, useEffect, useState } from 'react';
import {
  persistLocale,
  readInitialLocale,
  validateLocale,
  type SupportedLocale
} from '@invitation/core-security';
import { getDictionary, type UiDictionary } from '../i18n/index.ts';

export interface UseLanguageResult {
  locale: SupportedLocale;
  dictionary: UiDictionary;
  setLocale: (next: SupportedLocale) => void;
}

export function useLanguage(): UseLanguageResult {
  const [locale, setLocaleState] = useState<SupportedLocale>(() => readInitialLocale());
  const dictionary = getDictionary(locale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = dictionary.metaTitle;
  }, [locale, dictionary.metaTitle]);

  const setLocale = useCallback((nextLocale: SupportedLocale) => {
    const validated = validateLocale(nextLocale);
    persistLocale(validated);
    setLocaleState(validated);
  }, []);

  return {
    locale,
    dictionary,
    setLocale
  };
}
