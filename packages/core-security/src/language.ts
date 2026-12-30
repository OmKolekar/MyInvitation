export const SUPPORTED_LOCALES = ['mr', 'hi', 'en'] as const;

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: SupportedLocale = 'mr';
export const LOCALE_STORAGE_KEY = 'royal_invitation_locale_v1';

const LOCALE_SET = new Set<string>(SUPPORTED_LOCALES);

/**
 * Validates any external locale string against the strict ['mr', 'hi', 'en'] allowlist.
 */
export function validateLocale(rawLocale: string | null | undefined): SupportedLocale {
  if (typeof rawLocale !== 'string') {
    return DEFAULT_LOCALE;
  }
  const normalized = rawLocale.trim().toLowerCase();
  if (LOCALE_SET.has(normalized)) {
    return normalized as SupportedLocale;
  }
  return DEFAULT_LOCALE;
}

/**
 * Reads persisted locale from URL query (?lang=), hash (#lang=), or localStorage.
 * Always falls back safely to Marathi ('mr').
 */
export function readInitialLocale(): SupportedLocale {
  if (typeof window === 'undefined') {
    return DEFAULT_LOCALE;
  }

  try {
    const queryLang = new URLSearchParams(window.location.search).get('lang');
    if (queryLang && LOCALE_SET.has(queryLang.trim().toLowerCase())) {
      return validateLocale(queryLang);
    }

    const hashMatch = window.location.hash.match(/lang=(mr|hi|en)\b/i);
    if (hashMatch?.[1]) {
      return validateLocale(hashMatch[1]);
    }

    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored && LOCALE_SET.has(stored.trim().toLowerCase())) {
      return validateLocale(stored);
    }
  } catch {
    return DEFAULT_LOCALE;
  }

  return DEFAULT_LOCALE;
}

/**
 * Persists a validated locale to localStorage and URL query parameter without reloading.
 */
export function persistLocale(rawLocale: string): SupportedLocale {
  const safeLocale = validateLocale(rawLocale);
  if (typeof window === 'undefined') {
    return safeLocale;
  }

  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, safeLocale);
    const url = new URL(window.location.href);
    url.searchParams.set('lang', safeLocale);
    window.history.replaceState(null, '', url.toString());
  } catch {
    // Ignore storage/history failures in sandboxed or private browsing contexts.
  }

  return safeLocale;
}
