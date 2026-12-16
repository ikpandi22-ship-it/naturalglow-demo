import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import brand from '../../config/brand';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Persistent floating WhatsApp action button in the bottom-right corner.
 */
export default function FloatingWhatsAppButton() {
  const waHref = buildWhatsAppUrl(brand.floatingWhatsapp.message);

  return (
    <motion.a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={brand.floatingWhatsapp.label}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.5 }}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-warm-white/25 bg-forest px-4 py-3 text-xs font-medium text-warm-white shadow-floating transition hover:bg-deep-forest sm:px-5 sm:py-3.5 sm:text-sm"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">{brand.floatingWhatsapp.label}</span>
    </motion.a>
  );
}
