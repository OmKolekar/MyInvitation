import type { SupportedLocale } from '@invitation/core-security';
import { EventCard } from '../components/EventCard.tsx';
import type { CeremonyEvent } from '../config/invitation.data.ts';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll.ts';
import type { UiDictionary } from '../i18n/types.ts';

interface ScheduleSectionProps {
  events: readonly CeremonyEvent[];
  ceremonyTradition: string;
  locale: SupportedLocale;
  copy: UiDictionary['schedule'];
}

export function ScheduleSection({
  events,
  ceremonyTradition,
  locale,
  copy
}: ScheduleSectionProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="schedule"
      ref={ref}
      className="royal-section reveal-block"
      data-visible={isVisible}
      aria-labelledby="schedule-heading"
    >
      <div className="royal-shell">
        <div className="section-header">
          <h2 id="schedule-heading" className="section-title">
            {copy.sectionTitle}
          </h2>
          <p className="section-subtitle">
            {copy.sectionSubtitle} ({ceremonyTradition})
          </p>
        </div>

        <div className="grid-two">
          {events.map((ev) => (
            <EventCard key={ev.id} event={ev} locale={locale} labels={copy} />
          ))}
        </div>
      </div>
    </section>
  );
}
