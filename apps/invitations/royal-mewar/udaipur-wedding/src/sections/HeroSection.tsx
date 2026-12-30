import type { SupportedLocale } from '@invitation/core-security';
import { CountdownSeal } from '../components/CountdownSeal.tsx';
import { LanguageSwitcher } from '../components/LanguageSwitcher.tsx';
import { RoyalCrest } from '../components/RoyalCrest.tsx';
import type { InvitationData } from '../config/invitation.data.ts';
import { pickText } from '../i18n/index.ts';
import type { UiDictionary } from '../i18n/types.ts';

interface HeroSectionProps {
  data: InvitationData;
  locale: SupportedLocale;
  dictionary: UiDictionary;
  onChangeLocale: (next: SupportedLocale) => void;
}

export function HeroSection({
  data,
  locale,
  dictionary,
  onChangeLocale
}: HeroSectionProps) {
  return (
    <header className="hero-banner" id="top">
      <div className="royal-shell">
        <div className="hero-frame">
          <p className="hero-invocation">{pickText(data.sacredInvocation, locale)}</p>
          <span className="hero-seal-pill">{dictionary.hero.invitationSealLabel}</span>

          <RoyalCrest monogram={data.monogram} />

          <div className="hero-couple-block">
            <div>
              <h1 className="hero-couple-name">{pickText(data.couple.groomName, locale)}</h1>
              <p className="hero-couple-title">{pickText(data.couple.groomTitle, locale)}</p>
            </div>

            <div className="hero-weds-divider">
              <span>{dictionary.hero.wedsLabel}</span>
            </div>

            <div>
              <p className="hero-couple-name">{pickText(data.couple.brideName, locale)}</p>
              <p className="hero-couple-title">{pickText(data.couple.brideTitle, locale)}</p>
            </div>
          </div>

          <p className="hero-proclamation">{pickText(data.proclamationHeadline, locale)}</p>
          <p className="hero-elders">{pickText(data.eldersBlessing, locale)}</p>

          <CountdownSeal isoTimestamp={data.muhuratIsoTimestamp} copy={dictionary.hero} />

          <a className="hero-scroll-link" href="#families">
            {dictionary.hero.scrollCue}
          </a>

          <div className="hero-lang-row">
            <LanguageSwitcher
              locale={locale}
              groupLabel={dictionary.languageGroupLabel}
              onChangeLocale={onChangeLocale}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
