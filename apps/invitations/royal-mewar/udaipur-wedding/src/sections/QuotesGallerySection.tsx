import type { SupportedLocale } from '@invitation/core-security';
import { GalleryFrame } from '../components/GalleryFrame.tsx';
import type { InvitationData } from '../config/invitation.data.ts';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll.ts';
import { pickText } from '../i18n/index.ts';
import type { UiDictionary } from '../i18n/types.ts';

interface QuotesGallerySectionProps {
  quote: InvitationData['sacredQuote'];
  gallery: InvitationData['gallery'];
  locale: SupportedLocale;
  copy: UiDictionary['quotesGallery'];
}

export function QuotesGallerySection({
  quote,
  gallery,
  locale,
  copy
}: QuotesGallerySectionProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="gallery"
      ref={ref}
      className="royal-section reveal-block"
      data-visible={isVisible}
      aria-labelledby="gallery-heading"
    >
      <div className="royal-shell">
        <div className="section-header">
          <h2 id="gallery-heading" className="section-title">
            {copy.sectionTitle}
          </h2>
          <p className="section-subtitle">{copy.sectionSubtitle}</p>
        </div>

        <blockquote className="quote-parchment">
          <p className="quote-shloka">{quote.shloka}</p>
          <p>{pickText(quote.meaning, locale)}</p>
          <footer>— {pickText(quote.attribution, locale)}</footer>
        </blockquote>

        <div className="grid-three">
          {gallery.map((item) => (
            <GalleryFrame key={item.id} item={item} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}
