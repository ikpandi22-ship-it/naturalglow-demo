import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import brand from '../../config/brand';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import MotionSection from '../common/MotionSection';

/**
 * Full-width forest-green WhatsApp CTA band before the footer.
 */
export default function CtaBandSection() {
  const { eyebrow, headline, subtitle, buttonLabel, whatsappMessage } =
    brand.sections.ctaBand;
  const waHref = buildWhatsAppUrl(whatsappMessage);

  return (
    <MotionSection
      id="whatsapp-cta"
      ariaLabelledBy="cta-band-heading"
      className="bg-forest py-16 text-warm-white md:py-24"
    >
      <div className="container-editorial text-center">
        <span className="text-xs font-medium uppercase tracking-[0.22em] text-soft-sage">
          {eyebrow}
        </span>

        <h2
          id="cta-band-heading"
          className="mx-auto mt-3 max-w-3xl font-serif text-[34px] font-light leading-[1.14] text-warm-white sm:text-[44px]"
        >
          {headline}
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-warm-white/80 sm:text-base">
          {subtitle}
        </p>

        <div className="mt-8 flex justify-center">
          <motion.a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2.5 rounded-full bg-warm-white px-7 py-3.5 text-sm font-medium text-deep-forest shadow-soft transition hover:bg-soft-sage"
          >
            <MessageCircle className="h-4 w-4 text-forest" aria-hidden="true" />
            <span>{buttonLabel}</span>
            <ArrowRight className="h-4 w-4 text-forest" aria-hidden="true" />
          </motion.a>
        </div>
      </div>
    </MotionSection>
  );
}
