import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import brand from '../../config/brand';
import { formatPrice } from '../../utils/format';
import SafeImage from '../common/SafeImage';

/**
 * Full-screen subtle search overlay with live product filtering.
 */
export default function SearchOverlay({ isOpen, onClose, products, onSelectProduct }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return products.slice(0, 4);

    return products.filter((product) => {
      const text = [
        product.name,
        product.categoryLabel,
        product.shortDescription,
        ...(product.keyIngredients || []),
      ]
        .join(' ')
        .toLowerCase();
      return text.includes(trimmed);
    });
  }, [products, query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={brand.navigation.searchTitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-deep-forest/45 px-4 pt-16 backdrop-blur-sm sm:pt-24"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-card-lg border border-hairline bg-warm-white shadow-floating"
          >
            <div className="flex items-center gap-3 border-b border-hairline px-5 py-4">
              <Search className="h-5 w-5 text-forest/70" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={brand.navigation.searchPlaceholder}
                aria-label={brand.navigation.searchPlaceholder}
                className="w-full bg-transparent text-sm text-deep-forest placeholder:text-muted-ink/70 focus:outline-none sm:text-base"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-full p-1.5 text-muted-ink transition hover:bg-soft-sage/60 hover:text-deep-forest"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-5">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-muted-ink">
                {query.trim() ? `Results (${results.length})` : 'Popular Essentials'}
              </p>

              {results.length === 0 ? (
                <div className="rounded-card-sm bg-cream/70 px-4 py-8 text-center text-sm text-muted-ink">
                  {brand.navigation.searchEmpty}
                </div>
              ) : (
                <ul className="divide-y divide-hairline">
                  {results.map((product) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectProduct(product);
                          onClose();
                        }}
                        className="group flex w-full items-center gap-4 rounded-xl px-2 py-3 text-left transition hover:bg-soft-sage/35"
                      >
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-hairline bg-cream">
                          <SafeImage
                            src={product.images?.[0]}
                            alt={product.name}
                            width={56}
                            height={56}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="text-[11px] font-medium uppercase tracking-wider text-forest/75">
                            {product.categoryLabel}
                          </span>
                          <p className="truncate text-sm font-medium text-deep-forest sm:text-base">
                            {product.name}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 text-sm font-medium text-deep-forest">
                          <span>{formatPrice(product.price)}</span>
                          <ArrowUpRight
                            className="h-4 w-4 text-forest/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
