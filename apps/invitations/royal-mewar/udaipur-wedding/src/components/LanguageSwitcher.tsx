import { useRef, type KeyboardEvent } from 'react';
import { SUPPORTED_LOCALES, type SupportedLocale } from '@invitation/core-security';

interface LanguageSwitcherProps {
  locale: SupportedLocale;
  groupLabel: string;
  onChangeLocale: (next: SupportedLocale) => void;
}

const LOCALE_LABELS: Record<SupportedLocale, { text: string; nativeTitle: string }> = {
  mr: { text: 'मराठी', nativeTitle: 'मराठी (Marathi)' },
  hi: { text: 'हिन्दी', nativeTitle: 'हिन्दी (Hindi)' },
  en: { text: 'EN', nativeTitle: 'English' }
};

export function LanguageSwitcher({
  locale,
  groupLabel,
  onChangeLocale
}: LanguageSwitcherProps) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLButtonElement>) {
    let targetIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      targetIndex = (index + 1) % SUPPORTED_LOCALES.length;
    } else if (event.key === 'ArrowLeft') {
      targetIndex = (index - 1 + SUPPORTED_LOCALES.length) % SUPPORTED_LOCALES.length;
    }

    if (targetIndex !== null) {
      event.preventDefault();
      const targetLocale = SUPPORTED_LOCALES[targetIndex];
      if (targetLocale) {
        onChangeLocale(targetLocale);
        buttonRefs.current[targetIndex]?.focus();
      }
    }
  }

  return (
    <div className="lang-switcher" role="group" aria-label={groupLabel}>
      {SUPPORTED_LOCALES.map((code, idx) => {
        const meta = LOCALE_LABELS[code];
        const isActive = locale === code;
        return (
          <button
            key={code}
            ref={(el) => {
              buttonRefs.current[idx] = el;
            }}
            type="button"
            className="lang-switcher-btn"
            aria-pressed={isActive}
            title={meta.nativeTitle}
            lang={code}
            onClick={() => onChangeLocale(code)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
          >
            {meta.text}
          </button>
        );
      })}
    </div>
  );
}
