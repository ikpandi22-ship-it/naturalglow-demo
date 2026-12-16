import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Star } from 'lucide-react';
import brand from '../../config/brand';
import reviewsData from '../../data/reviews.json';
import MotionSection from '../common/MotionSection';
import SectionHeading from '../common/SectionHeading';

/**
 * Sample customer reviews section: 3-column grid on desktop,
 * gentle auto-advancing carousel on mobile (respecting reduced motion).
 */
export default function ReviewsSection() {
  const { eyebrow, title, subtitle, demoLabel } = brand.sections.reviews;
  const [activeMobileIdx, setActiveMobileIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || isPaused || reviewsData.length <= 1) return;
    const interval = setInterval(() => {
      setActiveMobileIdx((prev) => (prev + 1) % reviewsData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [prefersReducedMotion, isPaused]);

  const renderCard = (review) => (
    <article
      key={review.id}
      className="flex h-full flex-col justify-between rounded-card border border-hairline bg-warm-white p-6 shadow-soft"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
            {Array.from({ length: review.rating }).map((_, idx) => (
              <Star
                key={idx}
                className="h-3.5 w-3.5 fill-gold text-gold"
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="rounded-full bg-soft-sage/75 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-forest">
            {demoLabel}
          </span>
        </div>

        <blockquote className="mt-4 font-serif text-xl font-normal leading-relaxed text-deep-forest">
          “{review.quote}”
        </blockquote>
      </div>

      <div className="mt-6 flex items-center gap-3 border-t border-hairline/80 pt-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-xs font-semibold tracking-wider text-warm-white">
          {review.initials}
        </div>
        <div>
          <p className="text-xs font-semibold text-deep-forest">{review.authorLabel}</p>
          <p className="text-[11px] text-muted-ink">{review.product}</p>
        </div>
      </div>
    </article>
  );

  return (
    <MotionSection
      id="reviews"
      ariaLabelledBy="reviews-heading"
      className="section-padding bg-warm-white/60"
    >
      <div className="container-editorial">
        <SectionHeading
          id="reviews-heading"
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
        />

        {/* Desktop 3-column Grid */}
        <div className="mt-12 hidden gap-6 md:grid md:grid-cols-3">
          {reviewsData.map((review) => renderCard(review))}
        </div>

        {/* Mobile Gentle Carousel */}
        <div
          className="mt-10 md:hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <motion.div
            key={reviewsData[activeMobileIdx].id}
            initial={{ opacity: 0.4, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
          >
            {renderCard(reviewsData[activeMobileIdx])}
          </motion.div>

          <div className="mt-5 flex items-center justify-center gap-2">
            {reviewsData.map((review, idx) => (
              <button
                key={review.id}
                type="button"
                onClick={() => setActiveMobileIdx(idx)}
                aria-label={`Show sample review ${idx + 1}`}
                aria-current={idx === activeMobileIdx}
                className={`h-2 rounded-full transition-all ${
                  idx === activeMobileIdx ? 'w-6 bg-forest' : 'w-2 bg-sage/60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
