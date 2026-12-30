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
    <div className="grid-two venue-grid">
      <GoldFiligreeFrame className="venue-location-card">
        <div className="venue-location-header">
          <div className="venue-pin-badge" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 21s-6.5-6.1-6.5-11.25a6.5 6.5 0 1 1 13 0C18.5 14.9 12 21 12 21Z"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <circle cx="12" cy="9.75" r="2.35" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </div>
          <h3>{pickText(venue.palaceName, locale)}</h3>
          <p className="venue-address">{pickText(venue.address, locale)}</p>
        </div>

        <div className="venue-sanctuary-seal" aria-hidden="true">
          <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="32" r="29" stroke="#C99E46" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="32" cy="32" r="21" stroke="#4A0E17" strokeWidth="1.5" />
            <polygon points="32,14 36,28 50,32 36,36 32,50 28,36 14,32 28,28" fill="#C99E46" />
            <circle cx="32" cy="32" r="3.5" fill="#4A0E17" />
          </svg>
          <span className="venue-coords">PUNE • 18.5196° N, 73.8553° E</span>
        </div>

        {safeMapHref && (
          <div className="venue-cta-wrap">
            <a
              className="royal-cta-btn venue-map-btn"
              href={safeMapHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.openMapButton}
            </a>
          </div>
        )}
      </GoldFiligreeFrame>

      <GoldFiligreeFrame className="venue-hospitality-card">
        <div className="venue-info-item">
          <h3>{copy.parkingTitle}</h3>
          <p>{pickText(venue.parkingNotes, locale)}</p>
        </div>
        <div className="venue-info-item">
          <h4>{copy.hospitalityTitle}</h4>
          <p>{pickText(venue.hospitalityNotes, locale)}</p>
        </div>
        <div className="venue-info-item">
          <h4>{copy.travelTitle}</h4>
          <p>{pickText(venue.travelNotes, locale)}</p>
        </div>
      </GoldFiligreeFrame>
    </div>
  );
}
