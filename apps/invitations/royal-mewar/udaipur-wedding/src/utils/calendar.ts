import { escapeIcsText, type SupportedLocale } from '@invitation/core-security';
import type { CeremonyEvent } from '../config/invitation.data.ts';
import { pickText } from '../i18n/index.ts';

function toIcsUtcStamp(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return '20270221T061500Z';
  }
  return date
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');
}

function buildVEventBlock(
  event: CeremonyEvent,
  locale: SupportedLocale,
  occasionSlug: string
): string[] {
  const summary = escapeIcsText(pickText(event.title, locale), 160);
  const location = escapeIcsText(pickText(event.venueName, locale), 200);
  const rawDescription = event.description
    ? `${pickText(event.description, locale)} (${pickText(event.dressCode, locale)})`
    : pickText(event.dressCode, locale);
  const description = escapeIcsText(rawDescription, 450);

  return [
    'BEGIN:VEVENT',
    `UID:${escapeIcsText(`${occasionSlug}-${event.id}@royal-invitation`, 120)}`,
    `DTSTAMP:${toIcsUtcStamp(new Date().toISOString())}`,
    `DTSTART:${toIcsUtcStamp(event.isoStart)}`,
    `DTEND:${toIcsUtcStamp(event.isoEnd)}`,
    `SUMMARY:${summary}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${description}`,
    'END:VEVENT'
  ];
}

export function downloadEventsCalendar(
  events: readonly CeremonyEvent[],
  locale: SupportedLocale,
  occasionSlug: string,
  filename: string
): void {
  if (events.length === 0) {
    return;
  }

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal Invitation Platform//Marathi-First Wedding//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH'
  ];

  for (const event of events) {
    lines.push(...buildVEventBlock(event, locale, occasionSlug));
  }

  lines.push('END:VCALENDAR');

  const blob = new Blob([`${lines.join('\r\n')}\r\n`], {
    type: 'text/calendar;charset=utf-8'
  });
  const blobUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = blobUrl;
  anchor.download = filename;
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
}
