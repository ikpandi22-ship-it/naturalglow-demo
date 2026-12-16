import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import brand from '../../config/brand';
import media from '../../data/media.json';
import { formatPrice } from '../../utils/format';
import SafeImage from '../common/SafeImage';

/**
 * Split editorial hero section with arched botanical imagery,
 * decorative leaf silhouette, floating featured mini-card, and subtle entrance motion.
 */
export default function HeroSection({
  featuredProduct,
  onExploreProducts,
  onShopBestsellers,
  onSelectProduct,
}) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-botanical-tint pb-16 pt-8 sm:pt-12 md:pb-24 md:pt-16"
    >
      <div className="container-editorial grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-warm-white/90 px-3.5 py-1.5 text-xs font-medium tracking-[0.16em] text-forest uppercase shadow-2xs">
            <span className="h-1.5 w-1.5 rounded-full bg-sage" aria-hidden="true" />
            {brand.hero.eyebrow}
          </span>

          <h1
            id="hero-heading"
            className="mt-6 font-serif text-[38px] font-light leading-[1.08] tracking-tight text-deep-forest sm:text-[54px] lg:text-[62px] xl:text-[68px]"
          >
            {brand.hero.headlineBeforeAccent}
            <span
              className="italic"
              style={{
                color: 'color-mix(in srgb, rgb(var(--color-sage)) 55%, rgb(var(--color-forest)))',
              }}
            >
              {brand.hero.headlineAccent}
            </span>
            {brand.hero.headlineAfterAccent}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-ink sm:text-[17px]">
            {brand.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onExploreProducts}
              className="inline-flex items-center gap-2.5 rounded-full bg-forest px-7 py-3.5 text-sm font-medium text-warm-white shadow-soft transition hover:bg-deep-forest"
            >
              <span>{brand.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onShopBestsellers}
              className="inline-flex items-center rounded-full border border-forest/30 bg-warm-white/75 px-7 py-3.5 text-sm font-medium text-deep-forest transition hover:border-forest hover:bg-warm-white"
            >
              {brand.hero.secondaryCta}
            </motion.button>
          </div>

          <ul
            aria-label="Key store highlights"
            className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium tracking-wide text-muted-ink sm:text-[13px]"
          >
            {brand.hero.trustPoints.map((point, index) => (
              <li key={point} className="inline-flex items-center gap-4">
                <span>{point}</span>
                {index < brand.hero.trustPoints.length - 1 && (
                  <span aria-hidden="true" className="text-gold">
                    ·
                  </span>
                )}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right Editorial Image Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none"
        >
          {/* Soft decorative leaf silhouette behind arch */}
          <svg
            aria-hidden="true"
            viewBox="0 0 260 260"
            fill="none"
            className="pointer-events-none absolute -right-8 -top-8 h-52 w-52 text-soft-sage sm:h-64 sm:w-64"
          >
            <path
              d="M220 35C130 35 45 100 45 215C160 215 220 130 220 35Z"
              fill="currentColor"
              fillOpacity="0.85"
            />
            <path
              d="M45 215C105 155 155 105 205 52"
              stroke="rgb(var(--color-sage))"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          {/* Arched hero frame */}
          <div className="relative overflow-hidden rounded-t-[200px] rounded-b-[22px] border border-hairline bg-warm-white p-2.5 shadow-soft sm:p-3">
            <div className="aspect-[4/4.6] w-full overflow-hidden rounded-t-[190px] rounded-b-[16px] bg-soft-sage/40">
              <SafeImage
                src={media.hero.mainImage}
                alt={media.hero.mainAlt}
                width={800}
                height={920}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Floating mini product card */}
          {featuredProduct && (
            <motion.button
              type="button"
              onClick={() => onSelectProduct(featuredProduct)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              whileHover={{ y: -3 }}
              className="absolute -bottom-4 left-3 flex max-w-[260px] items-center gap-3.5 rounded-card border border-hairline bg-warm-white/95 p-3 text-left shadow-floating backdrop-blur-md transition sm:-left-6 sm:bottom-8"
            >
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-soft-sage/50">
                <SafeImage
                  src={featuredProduct.images?.[0]}
                  alt={featuredProduct.name}
                  width={56}
                  height={56}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-forest/75">
                  {brand.hero.featuredBadge}
                </span>
                <p className="truncate text-sm font-medium text-deep-forest">
                  {featuredProduct.name}
                </p>
                <div className="mt-0.5 flex items-center gap-2 text-xs">
                  <span className="font-semibold text-forest">
                    {formatPrice(featuredProduct.price)}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-muted-ink">
                    <Star className="h-3 w-3 fill-gold text-gold" aria-hidden="true" />
                    {featuredProduct.rating}
                  </span>
                </div>
              </div>
            </motion.button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
