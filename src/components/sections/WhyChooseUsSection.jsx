import { motion } from 'framer-motion';
import { Leaf, ShieldCheck, Sparkles, Sun } from 'lucide-react';
import brand from '../../config/brand';
import MotionSection from '../common/MotionSection';
import SectionHeading from '../common/SectionHeading';

const ICON_MAP = {
  Leaf,
  Sparkles,
  Sun,
  ShieldCheck,
};

/**
 * 4-card promise grid highlighting botanical focus and everyday care.
 */
export default function WhyChooseUsSection() {
  const { eyebrow, title, subtitle, items } = brand.sections.whyChooseUs;

  return (
    <MotionSection
      id="why-choose-us"
      ariaLabelledBy="why-choose-heading"
      className="section-padding bg-cream"
    >
      <div className="container-editorial">
        <SectionHeading
          id="why-choose-heading"
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {items.map((item, idx) => {
            const IconComponent = ICON_MAP[item.icon] || Leaf;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-card border border-hairline bg-warm-white p-6 shadow-soft transition-shadow duration-300 hover:shadow-soft-hover"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-soft-sage/75 text-forest">
                  <IconComponent className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-normal leading-snug text-deep-forest">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
