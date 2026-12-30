import { sanitizeTelHref, type SupportedLocale } from '@invitation/core-security';
import { AudioToggle } from '../components/AudioToggle.tsx';
import { LanguageSwitcher } from '../components/LanguageSwitcher.tsx';
import type { InvitationData } from '../config/invitation.data.ts';
import { pickText } from '../i18n/index.ts';
import type { UiDictionary } from '../i18n/types.ts';
import { downloadEventsCalendar } from '../utils/calendar.ts';

interface FooterSectionProps {
  data: InvitationData;
  locale: SupportedLocale;
  dictionary: UiDictionary;
  onChangeLocale: (next: SupportedLocale) => void;
}

export function FooterSection({
  data,
  locale,
  dictionary,
  onChangeLocale
}: FooterSectionProps) {
  const mainCeremony = data.events.filter((ev) => ev.isMainCeremony);
  const { footer } = dictionary;

  return (
    <footer className="royal-footer">
      <div className="royal-shell">
        <div className="footer-grid">
          <div>
            <h2 className="footer-heading">{footer.calendarTitle}</h2>
            <div className="footer-actions">
              <button
                type="button"
                className="footer-btn"
                onClick={() =>
                  downloadEventsCalendar(
                    mainCeremony.length > 0 ? mainCeremony : data.events.slice(0, 1),
                    locale,
                    data.occasionSlug,
                    `${data.occasionSlug}-muhurat.ics`
                  )
                }
              >
                {footer.addMainCeremony}
              </button>
              <button
                type="button"
                className="footer-btn"
                onClick={() =>
                  downloadEventsCalendar(
                    data.events,
                    locale,
                    data.occasionSlug,
                    `${data.occasionSlug}-all-ceremonies.ics`
                  )
                }
              >
                {footer.addAllEvents}
              </button>
            </div>
          </div>

          <div>
            <h2 className="footer-heading">{footer.contactsTitle}</h2>
            <div className="footer-actions">
              {data.coordinators.map((coord) => {
                const telHref = sanitizeTelHref(coord.phone);
                return (
                  <div key={coord.id}>
                    <div>{pickText(coord.name, locale)}</div>
                    <div>{pickText(coord.role, locale)}</div>
                    {telHref ? <a href={telHref}>{coord.phone}</a> : <span>{coord.phone}</span>}
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="footer-heading">{footer.audioAriaLabel}</h2>
            <div className="footer-actions">
              <AudioToggle
                playLabel={footer.audioPlay}
                muteLabel={footer.audioMute}
                ariaLabel={footer.audioAriaLabel}
              />
            </div>
          </div>
        </div>

        <div className="footer-signoff">
          <p>{footer.blessingSignoff}</p>
          <LanguageSwitcher
            locale={locale}
            groupLabel={dictionary.languageGroupLabel}
            onChangeLocale={onChangeLocale}
          />
        </div>
      </div>
    </footer>
  );
}
