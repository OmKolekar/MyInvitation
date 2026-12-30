import type { SupportedLocale } from '@invitation/core-security';
import type { CeremonyEvent } from '../config/invitation.data.ts';
import { pickText } from '../i18n/index.ts';
import type { UiDictionary } from '../i18n/types.ts';
import { GoldFiligreeFrame } from './GoldFiligreeFrame.tsx';

interface EventCardProps {
  event: CeremonyEvent;
  locale: SupportedLocale;
  labels: UiDictionary['schedule'];
}

export function EventCard({ event, locale, labels }: EventCardProps) {
  return (
    <GoldFiligreeFrame highlighted={Boolean(event.isMainCeremony)}>
      <h3>{pickText(event.title, locale)}</h3>
      <p className="family-note">{pickText(event.subtitle, locale)}</p>
      <div className="event-meta-list">
        <p className="event-meta-row">
          <strong>{labels.dateLabel}:</strong> {pickText(event.dateDisplay, locale)}
        </p>
        <p className="event-meta-row">
          <strong>{labels.timeLabel}:</strong> {pickText(event.timeDisplay, locale)}
        </p>
        <p className="event-meta-row">
          <strong>{labels.venueLabel}:</strong> {pickText(event.venueName, locale)}
        </p>
        <p className="event-meta-row">
          <strong>{labels.dressCodeLabel}:</strong> {pickText(event.dressCode, locale)}
        </p>
      </div>
      {event.description ? <p>{pickText(event.description, locale)}</p> : null}
    </GoldFiligreeFrame>
  );
}
