import { sanitizeHttpsUrl, type SupportedLocale } from '@invitation/core-security';
import type { InvitationData } from '../config/invitation.data.ts';
import { pickText } from '../i18n/index.ts';
import type { UiDictionary } from '../i18n/types.ts';
import { GoldFiligreeFrame } from './GoldFiligreeFrame.tsx';

interface VenueMapBlockProps {
  venue: InvitationData['venue'];
  locale: SupportedLocale;
  copy: UiDictionary['venue'];
}

export function VenueMapBlock({ venue, locale, copy }: VenueMapBlockProps) {
  const safeMapHref = sanitizeHttpsUrl(venue.mapUrl);

  return (
    <div className="grid-two">
      <GoldFiligreeFrame>
        <h3>{pickText(venue.palaceName, locale)}</h3>
        <p className="family-note">{pickText(venue.address, locale)}</p>
        {safeMapHref && (
          <p>
            <a
              className="royal-cta-btn"
              href={safeMapHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.openMapButton}
            </a>
          </p>
        )}
      </GoldFiligreeFrame>

      <GoldFiligreeFrame>
        <h3>{copy.parkingTitle}</h3>
        <p className="family-note">{pickText(venue.parkingNotes, locale)}</p>
        <h4>{copy.hospitalityTitle}</h4>
        <p className="family-note">{pickText(venue.hospitalityNotes, locale)}</p>
        <h4>{copy.travelTitle}</h4>
        <p>{pickText(venue.travelNotes, locale)}</p>
      </GoldFiligreeFrame>
    </div>
  );
}
