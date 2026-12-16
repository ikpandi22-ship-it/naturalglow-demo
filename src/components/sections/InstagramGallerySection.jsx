import { ArrowUpRight, Heart, Instagram, MessageCircle } from 'lucide-react';
import brand from '../../config/brand';
import media from '../../data/media.json';
import MotionSection from '../common/MotionSection';
import SafeImage from '../common/SafeImage';
import SectionHeading from '../common/SectionHeading';

/**
 * 6-tile square Instagram gallery with hover interaction overlay.
 */
export default function InstagramGallerySection() {
  const { eyebrow, title, subtitle, followCta } = brand.sections.instagram;

  return (
    <MotionSection
      id="community"
      ariaLabelledBy="instagram-heading"
      className="section-padding bg-cream"
    >
      <div className="container-editorial">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="instagram-heading"
            eyebrow={eyebrow}
            title={title}
            subtitle={subtitle}
            align="left"
          />

          <a
            href={brand.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-forest/30 bg-warm-white px-5 py-2.5 text-xs font-medium text-deep-forest transition hover:border-forest hover:bg-soft-sage/50 md:self-auto"
          >
            <Instagram className="h-4 w-4 text-forest" aria-hidden="true" />
            <span>
              {followCta} {brand.instagramHandle}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {media.instagramGallery.map((tile) => (
            <a
              key={tile.id}
              href={brand.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${tile.alt} — view on ${brand.instagramHandle}`}
              className="group relative aspect-square overflow-hidden rounded-card-sm border border-hairline bg-soft-sage/45"
            >
              <SafeImage
                src={tile.image}
                alt={tile.alt}
                width={360}
                height={360}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center gap-4 bg-deep-forest/55 text-xs font-medium text-warm-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="inline-flex items-center gap-1">
                  <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
                  {tile.likes}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {tile.comments}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
