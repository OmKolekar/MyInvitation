import { useState } from 'react';
import type { SupportedLocale } from '@invitation/core-security';
import { GoldFiligreeFrame } from '../components/GoldFiligreeFrame.tsx';
import type { FamilySide, InvitationData } from '../config/invitation.data.ts';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll.ts';
import { pickText } from '../i18n/index.ts';
import type { UiDictionary } from '../i18n/types.ts';

interface FamiliesSectionProps {
  families: InvitationData['families'];
  locale: SupportedLocale;
  copy: UiDictionary['families'];
}

interface HouseholdCardProps {
  badge: string;
  side: FamilySide;
  locale: SupportedLocale;
  showLineage: boolean;
  gotraLabel: string;
  originLabel: string;
}

function HouseholdCard({
  badge,
  side,
  locale,
  showLineage,
  gotraLabel,
  originLabel
}: HouseholdCardProps) {
  return (
    <GoldFiligreeFrame>
      <span className="family-badge">{badge}</span>
      <h3 className="family-parents">{pickText(side.parentsHeading, locale)}</h3>
      <p className="family-note">{pickText(side.grandparentsBlessing, locale)}</p>
      <p>{pickText(side.siblingsNote, locale)}</p>
      {showLineage && (
        <div className="lineage-extra">
          <p>
            <strong>{gotraLabel}:</strong> {pickText(side.gotra, locale)}
          </p>
          <p>
            <strong>{originLabel}:</strong> {pickText(side.ancestralSeat, locale)}
          </p>
        </div>
      )}
    </GoldFiligreeFrame>
  );
}

export function FamiliesSection({ families, locale, copy }: FamiliesSectionProps) {
  const [showLineage, setShowLineage] = useState(false);
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="families"
      ref={ref}
      className="royal-section reveal-block"
      data-visible={isVisible}
      aria-labelledby="families-heading"
    >
      <div className="royal-shell">
        <div className="section-header">
          <h2 id="families-heading" className="section-title">
            {copy.sectionTitle}
          </h2>
          <p className="section-subtitle">{copy.sectionSubtitle}</p>
        </div>

        <div className="grid-two">
          <HouseholdCard
            badge={copy.groomFamilyLabel}
            side={families.groom}
            locale={locale}
            showLineage={showLineage}
            gotraLabel={copy.gotraLabel}
            originLabel={copy.originLabel}
          />
          <HouseholdCard
            badge={copy.brideFamilyLabel}
            side={families.bride}
            locale={locale}
            showLineage={showLineage}
            gotraLabel={copy.gotraLabel}
            originLabel={copy.originLabel}
          />
        </div>

        <div className="lineage-toggle-wrap">
          <button
            type="button"
            className="royal-outline-btn"
            aria-expanded={showLineage}
            onClick={() => setShowLineage((prev) => !prev)}
          >
            {showLineage ? copy.hideLineageDetails : copy.showLineageDetails}
          </button>
        </div>
      </div>
    </section>
  );
}
