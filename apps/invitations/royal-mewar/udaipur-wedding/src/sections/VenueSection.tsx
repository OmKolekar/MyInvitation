import type { SupportedLocale } from '@invitation/core-security';
import { VenueMapBlock } from '../components/VenueMapBlock.tsx';
import type { InvitationData } from '../config/invitation.data.ts';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll.ts';
import type { UiDictionary } from '../i18n/types.ts';

interface VenueSectionProps {
  venue: InvitationData['venue'];
  locale: SupportedLocale;
  copy: UiDictionary['venue'];
}

export function VenueSection({ venue, locale, copy }: VenueSectionProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="venue"
      ref={ref}
      className="royal-section reveal-block"
      data-visible={isVisible}
      aria-labelledby="venue-heading"
    >
      <div className="royal-shell">
        <div className="section-header">
          <h2 id="venue-heading" className="section-title">
            {copy.sectionTitle}
          </h2>
          <p className="section-subtitle">{copy.sectionSubtitle}</p>
        </div>

        <VenueMapBlock venue={venue} locale={locale} copy={copy} />
      </div>
    </section>
  );
}
