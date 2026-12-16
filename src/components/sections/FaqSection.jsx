import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import brand from '../../config/brand';
import faqsData from '../../data/faqs.json';
import MotionSection from '../common/MotionSection';
import SectionHeading from '../common/SectionHeading';

/**
 * Accessible animated FAQ accordion with 6 sample questions.
 */
export default function FaqSection() {
  const [openId, setOpenId] = useState(faqsData[0]?.id || null);
  const { eyebrow, title, subtitle } = brand.sections.faq;

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <MotionSection
      id="faq"
      ariaLabelledBy="faq-heading"
      className="section-padding bg-warm-white/65"
    >
      <div className="container-editorial max-w-4xl">
        <SectionHeading
          id="faq-heading"
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
        />

        <div className="mt-12 space-y-3.5">
          {faqsData.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const buttonId = `faq-trigger-${faq.id}`;

            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-card border border-hairline bg-warm-white transition-shadow hover:shadow-soft"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-sm font-medium text-deep-forest sm:text-base"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-forest transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-hairline/70 px-6 pb-5 pt-3.5 text-sm leading-relaxed text-muted-ink">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
