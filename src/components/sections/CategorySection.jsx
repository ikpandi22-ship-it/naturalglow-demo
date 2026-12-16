import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import brand from '../../config/brand';
import MotionSection from '../common/MotionSection';
import SafeImage from '../common/SafeImage';
import SectionHeading from '../common/SectionHeading';

/**
 * 4-card category showcase that filters and scrolls smoothly to the shop grid.
 */
export default function CategorySection({ categories, onSelectCategory }) {
  return (
    <MotionSection
      id="categories"
      ariaLabelledBy="categories-heading"
      className="section-padding bg-cream"
    >
      <div className="container-editorial">
        <SectionHeading
          id="categories-heading"
          eyebrow={brand.sections.categories.eyebrow}
          title={brand.sections.categories.title}
          subtitle={brand.sections.categories.subtitle}
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              onClick={() => onSelectCategory(category.id)}
              className="group relative overflow-hidden rounded-card border border-hairline bg-warm-white text-left shadow-soft transition-shadow hover:shadow-soft-hover"
            >
              <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-soft-sage/50">
                <SafeImage
                  src={category.image}
                  alt={category.name}
                  width={500}
                  height={575}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Subtle bottom scrim for AA contrast on overlay text */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-deep-forest/80 via-deep-forest/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-warm-white">
                  <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-soft-sage">
                    {category.count} {category.count === 1 ? 'Product' : 'Products'}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-normal leading-snug text-warm-white">
                    {category.name}
                  </h3>
                  <div className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-warm-white/90">
                    <span>{brand.sections.categories.exploreLabel}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
