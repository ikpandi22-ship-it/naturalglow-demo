import { motion } from 'framer-motion';
import brand from '../../config/brand';
import ingredientsData from '../../data/ingredients.json';
import MotionSection from '../common/MotionSection';
import SafeImage from '../common/SafeImage';
import SectionHeading from '../common/SectionHeading';

/**
 * Botanical ingredients showcase: horizontal snap scroll on mobile, 6-column grid on desktop.
 */
export default function IngredientsSection() {
  const { eyebrow, title, subtitle } = brand.sections.ingredients;

  return (
    <MotionSection
      id="ingredients"
      ariaLabelledBy="ingredients-heading"
      className="section-padding bg-cream"
    >
      <div className="container-editorial">
        <SectionHeading
          id="ingredients-heading"
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
        />

        <div className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
          {ingredientsData.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="w-48 shrink-0 snap-start rounded-card border border-hairline bg-warm-white p-5 text-center shadow-soft transition-shadow hover:shadow-soft-hover sm:w-auto"
            >
              <div className="mx-auto h-24 w-24 overflow-hidden rounded-full border border-hairline bg-soft-sage/45">
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  width={96}
                  height={96}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <h3 className="mt-4 font-serif text-xl font-normal text-deep-forest">
                {item.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-ink">
                {item.note}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
