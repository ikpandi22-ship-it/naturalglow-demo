import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import brand from '../../config/brand';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Slim, dismissible top demo banner configured from brand.js.
 */
export default function DemoRibbon() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const waHref = buildWhatsAppUrl(brand.demoRibbon.whatsappMessage);

  return (
    <div className="relative z-50 border-b border-warm-white/10 bg-deep-forest px-4 py-2 text-warm-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-x-2.5 gap-y-1 pr-7 text-center text-xs tracking-wide sm:text-[13px]">
        <span className="text-warm-white/90">{brand.demoRibbon.text}</span>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-full bg-warm-white/12 px-2.5 py-0.5 font-medium text-warm-white transition hover:bg-warm-white/20"
        >
          <span>{brand.demoRibbon.ctaLabel}</span>
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss demo notice"
        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-warm-white/70 transition hover:bg-warm-white/10 hover:text-warm-white"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
