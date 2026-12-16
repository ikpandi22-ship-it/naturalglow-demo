import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Minus, Plus, ShoppingBag, Star, X } from 'lucide-react';
import brand from '../../config/brand';
import useCart from '../../hooks/useCart';
import { formatPrice } from '../../utils/format';
import { buildProductWhatsAppUrl } from '../../utils/whatsapp';
import SafeImage from '../common/SafeImage';

/**
 * Product Detail Modal with image gallery thumbnails, ingredients,
 * usage notes, quantity selector, Add to Cart, and direct WhatsApp order.
 */
export default function ProductModal({ product, onClose }) {
  const { addItem } = useCart();
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    setActiveImgIdx(0);
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;

    const prevFocus = document.activeElement;
    const timer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      if (prevFocus && typeof prevFocus.focus === 'function') {
        prevFocus.focus();
      }
    };
  }, [product, onClose]);

  const modalCopy = brand.sections.shop.modal;
  const images = product?.images || [];
  const activeImage = images[activeImgIdx] || images[0];
  const whatsappUrl = product ? buildProductWhatsAppUrl(product, quantity) : '#';

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-deep-forest/50 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-card-lg border border-hairline bg-warm-white shadow-floating"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-warm-white/95 text-deep-forest transition hover:bg-soft-sage"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left: Image Gallery */}
              <div className="bg-cream/65 p-5 sm:p-7 md:col-span-6">
                <div className="aspect-square w-full overflow-hidden rounded-card border border-hairline bg-soft-sage/35">
                  <SafeImage
                    src={activeImage}
                    alt={product.name}
                    width={600}
                    height={600}
                    className="h-full w-full object-cover"
                  />
                </div>

                {images.length > 1 && (
                  <div className="mt-3.5 flex gap-3">
                    {images.map((imgUrl, idx) => (
                      <button
                        key={imgUrl}
                        type="button"
                        onClick={() => setActiveImgIdx(idx)}
                        aria-label={`View image ${idx + 1} of ${product.name}`}
                        className={`h-16 w-16 overflow-hidden rounded-xl border-2 transition ${
                          idx === activeImgIdx
                            ? 'border-forest'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <SafeImage
                          src={imgUrl}
                          alt={`${product.name} preview ${idx + 1}`}
                          width={64}
                          height={64}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right: Product Details */}
              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 pr-8">
                    <span className="rounded-full bg-soft-sage px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-forest">
                      {product.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-deep-forest">
                      <Star className="h-3.5 w-3.5 fill-gold text-gold" aria-hidden="true" />
                      {product.rating.toFixed(1)}
                    </span>
                  </div>

                  <h2
                    id="product-modal-title"
                    className="mt-3 font-serif text-3xl font-normal leading-tight text-deep-forest sm:text-4xl"
                  >
                    {product.name}
                  </h2>

                  <div className="mt-2.5 flex items-baseline gap-3">
                    <span className="text-2xl font-semibold text-forest">
                      {formatPrice(product.price)}
                    </span>
                    <span className="text-xs text-muted-ink">
                      {modalCopy.sizeLabel}: {product.size}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted-ink">
                    {product.shortDescription}
                  </p>

                  {/* Key Ingredients */}
                  <div className="mt-5 border-t border-hairline pt-4">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-deep-forest">
                      {modalCopy.ingredientsHeading}
                    </h3>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {(product.keyIngredients || []).map((ingredient) => (
                        <span
                          key={ingredient}
                          className="rounded-full border border-hairline bg-cream/70 px-3 py-1 text-xs text-deep-forest"
                        >
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* How to Use */}
                  <div className="mt-5 border-t border-hairline pt-4">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-deep-forest">
                      {modalCopy.howToUseHeading}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-ink sm:text-[13px]">
                      {product.howToUse}
                    </p>
                  </div>
                </div>

                {/* Quantity & Order CTAs */}
                <div className="mt-6 border-t border-hairline pt-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-wider text-muted-ink">
                      {modalCopy.quantityLabel}
                    </span>
                    <div className="inline-flex items-center rounded-full border border-hairline bg-cream/60 p-1">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-deep-forest transition hover:bg-warm-white"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-[32px] text-center text-sm font-medium text-deep-forest">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                        aria-label="Increase quantity"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-deep-forest transition hover:bg-warm-white"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        addItem(product, quantity);
                        onClose();
                      }}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-medium text-warm-white transition hover:bg-deep-forest"
                    >
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      <span>{modalCopy.addToCartLabel}</span>
                    </motion.button>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/35 bg-warm-white px-5 py-3 text-sm font-medium text-forest transition hover:border-forest hover:bg-soft-sage/45"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{modalCopy.whatsappOrderLabel}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
