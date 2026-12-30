import { lazy, Suspense } from 'react';
import { LanguageSwitcher } from './components/LanguageSwitcher.tsx';
import { MandalaDivider } from './components/MandalaDivider.tsx';
import { INVITATION_DATA } from './config/invitation.data.ts';
import { useLanguage } from './hooks/useLanguage.ts';
import { pickText } from './i18n/index.ts';
import { FamiliesSection } from './sections/FamiliesSection.tsx';
import { FooterSection } from './sections/FooterSection.tsx';
import { HeroSection } from './sections/HeroSection.tsx';
import { ScheduleSection } from './sections/ScheduleSection.tsx';
import { VenueSection } from './sections/VenueSection.tsx';

const QuotesGallerySection = lazy(() =>
  import('./sections/QuotesGallerySection.tsx').then((mod) => ({
    default: mod.QuotesGallerySection
  }))
);

export function App() {
  const { locale, dictionary, setLocale } = useLanguage();

  return (
    <>
      <a className="skip-link" href="#main-invitation">
        {dictionary.skipToContent}
      </a>

      <nav className="royal-topbar" aria-label={dictionary.navAriaLabel}>
        <div className="royal-shell royal-topbar-inner">
          <a className="royal-brand-monogram" href="#top">
            <span>{INVITATION_DATA.monogram}</span>
          </a>

          <ul className="royal-nav-list">
            <li>
              <a className="royal-nav-link" href="#families">
                {dictionary.navLinks.families}
              </a>
            </li>
            <li>
              <a className="royal-nav-link" href="#schedule">
                {dictionary.navLinks.schedule}
              </a>
            </li>
            <li>
              <a className="royal-nav-link" href="#venue">
                {dictionary.navLinks.venue}
              </a>
            </li>
            <li>
              <a className="royal-nav-link" href="#gallery">
                {dictionary.navLinks.gallery}
              </a>
            </li>
          </ul>

          <LanguageSwitcher
            locale={locale}
            groupLabel={dictionary.languageGroupLabel}
            onChangeLocale={setLocale}
          />
        </div>
      </nav>

      <HeroSection
        data={INVITATION_DATA}
        locale={locale}
        dictionary={dictionary}
        onChangeLocale={setLocale}
      />

      <main id="main-invitation">
        <FamiliesSection
          families={INVITATION_DATA.families}
          locale={locale}
          copy={dictionary.families}
        />

        <MandalaDivider />

        <ScheduleSection
          events={INVITATION_DATA.events}
          ceremonyTradition={pickText(INVITATION_DATA.ceremonyTraditionLabel, locale)}
          locale={locale}
          copy={dictionary.schedule}
        />

        <MandalaDivider />

        <VenueSection
          venue={INVITATION_DATA.venue}
          locale={locale}
          copy={dictionary.venue}
        />

        <MandalaDivider />

        <Suspense fallback={<div className="royal-shell" />}>
          <QuotesGallerySection
            quote={INVITATION_DATA.sacredQuote}
            gallery={INVITATION_DATA.gallery}
            locale={locale}
            copy={dictionary.quotesGallery}
          />
        </Suspense>
      </main>

      <FooterSection
        data={INVITATION_DATA}
        locale={locale}
        dictionary={dictionary}
        onChangeLocale={setLocale}
      />
    </>
  );
}
