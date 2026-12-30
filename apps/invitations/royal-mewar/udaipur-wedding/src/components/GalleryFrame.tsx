import { useState } from 'react';
import type { SupportedLocale } from '@invitation/core-security';
import type { GalleryItem } from '../config/invitation.data.ts';
import { pickText } from '../i18n/index.ts';
import { GoldFiligreeFrame } from './GoldFiligreeFrame.tsx';

interface GalleryFrameProps {
  item: GalleryItem;
  locale: SupportedLocale;
}

const FALLBACK_PORTRAIT = '/assets/royal-seal.svg';

export function GalleryFrame({ item, locale }: GalleryFrameProps) {
  const [src, setSrc] = useState(item.imageSrc);

  return (
    <GoldFiligreeFrame>
      <figure className="gallery-figure">
        <img
          className="gallery-img"
          src={src}
          alt={pickText(item.alt, locale)}
          width={item.width}
          height={item.height}
          loading="lazy"
          decoding="async"
          onError={() => {
            if (src !== FALLBACK_PORTRAIT) {
              setSrc(FALLBACK_PORTRAIT);
            }
          }}
        />
        <figcaption className="gallery-caption">{pickText(item.caption, locale)}</figcaption>
      </figure>
    </GoldFiligreeFrame>
  );
}
