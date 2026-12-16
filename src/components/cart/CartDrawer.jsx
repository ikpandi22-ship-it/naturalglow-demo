import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import brand from '../../config/brand';
import useCart from '../../hooks/useCart';
import { formatPrice } from '../../utils/format';
import { buildCartWhatsAppUrl } from '../../utils/whatsapp';
import SafeImage from '../common/SafeImage';

/**
 * Slide-over right shopping bag drawer with persistent items,
 * quantity adjustments, empty state, and WhatsApp checkout generation.
 */
export default function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    showToast,
  } = useCart();

  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isCartOpen) return;

    const prevFocus = document.activeElement;
    const timer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeCart();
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
  }, [isCartOpen, closeCart]);

  const handleWhatsAppCheckout = () => {
    const url = buildCartWhatsAppUrl(items, subtotal);
    if (!url) {
      showToast(brand.cart.emptyOrderNotice, 'error');
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={closeCart}
          className="fixed inset-0 z-50 flex justify-end bg-deep-forest/45 backdrop-blur-xs"
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 330, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col bg-warm-white shadow-floating"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-forest" strokeWidth={1.75} aria-hidden="true" />
                <h2
                  id="cart-drawer-title"
                  className="font-serif text-2xl font-normal text-deep-forest"
                >
                  {brand.cart.title}
                </h2>
                <span className="rounded-full bg-soft-sage px-2.5 py-0.5 text-xs font-medium text-forest">
                  {itemCount}
                </span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeCart}
                aria-label="Close shopping bag"
                className="rounded-full p-2 text-muted-ink transition hover:bg-soft-sage/60 hover:text-deep-forest"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-soft-sage/75 text-forest">
                    <ShoppingBag className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-normal text-deep-forest">
                    {brand.cart.emptyTitle}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-muted-ink">
                    {brand.cart.emptySubtitle}
                  </p>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="mt-6 rounded-full bg-forest px-6 py-3 text-sm font-medium text-warm-white transition hover:bg-deep-forest"
                  >
                    {brand.cart.continueLabel}
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-hairline">
                  {items.map((item) => (
                    <li key={item.id} className="flex gap-4 py-4">
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-hairline bg-cream">
                        <SafeImage
                          src={item.image}
                          alt={item.imageAlt || item.name}
                          width={80}
                          height={80}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="truncate text-sm font-medium text-deep-forest">
                              {item.name}
                            </h3>
                            {item.size && (
                              <span className="text-xs text-muted-ink">{item.size}</span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label={`${brand.cart.removeLabel}: ${item.name}`}
                            className="rounded-full p-1 text-muted-ink transition hover:bg-soft-sage/60 hover:text-deep-forest"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-hairline bg-cream/70 p-0.5">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-deep-forest transition hover:bg-warm-white"
                            >
                              <Minus className="h-3 w-3" aria-hidden="true" />
                            </button>
                            <span className="min-w-[26px] text-center text-xs font-medium text-deep-forest">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-deep-forest transition hover:bg-warm-white"
                            >
                              <Plus className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold text-deep-forest">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-hairline bg-cream/65 px-6 py-5">
                <div className="flex items-center justify-between text-base font-medium text-deep-forest">
                  <span>{brand.cart.subtotalLabel}</span>
                  <span className="text-lg font-semibold text-forest">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-ink">{brand.cart.shippingNote}</p>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={handleWhatsAppCheckout}
                  disabled={items.length === 0}
                  className="mt-4 flex w-full items-center justify-center gap-2.5 rounded-full bg-forest px-6 py-3.5 text-sm font-medium text-warm-white shadow-soft transition hover:bg-deep-forest disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{brand.cart.orderWhatsappLabel}</span>
                </motion.button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
