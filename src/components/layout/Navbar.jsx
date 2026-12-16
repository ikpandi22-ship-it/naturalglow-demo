import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Leaf, Menu, Search, ShoppingBag, X } from 'lucide-react';
import brand from '../../config/brand';
import useCart from '../../hooks/useCart';

/**
 * Sticky editorial navbar that turns cream with blur on scroll,
 * featuring active section tracking, search trigger, bag count bump,
 * and an accessible focus-trapped mobile drawer.
 */
export default function Navbar({ activeSection, onNavigateSection, onOpenSearch }) {
  const { itemCount, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const drawerRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Accessible focus trap & ESC handling for full-height mobile menu
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousFocus = document.activeElement;
    const container = drawerRef.current;
    const focusableSelector =
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

    const focusFirst = () => {
      const focusables = container?.querySelectorAll(focusableSelector);
      focusables?.[0]?.focus();
    };
    const timer = setTimeout(focusFirst, 40);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !container) return;

      const focusables = Array.from(container.querySelectorAll(focusableSelector));
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus();
      } else {
        menuButtonRef.current?.focus();
      }
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (event, sectionId) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-hairline bg-cream/92 shadow-soft backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="container-editorial flex h-18 items-center justify-between gap-4">
          {/* Left: Mobile menu button + Brand Wordmark */}
          <div className="flex items-center gap-3">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={brand.navigation.menuOpenLabel}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-deep-forest transition hover:bg-soft-sage/60 md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>

            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, 'home')}
              className="inline-flex items-center gap-2 text-deep-forest"
            >
              <Leaf className="h-4 w-4 text-forest" strokeWidth={1.75} aria-hidden="true" />
              <span className="text-sm font-semibold uppercase tracking-[0.24em] sm:text-base">
                {brand.logoText}
              </span>
            </a>
          </div>

          {/* Center: Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
            {brand.navigation.links.map((link) => {
              const isActive = activeSection === link.sectionId;
              return (
                <a
                  key={link.sectionId}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.sectionId)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-deep-forest'
                      : 'text-muted-ink hover:text-deep-forest'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-forest"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Search + Bag */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={brand.navigation.searchTitle}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-deep-forest transition hover:bg-soft-sage/60"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <motion.button
              type="button"
              onClick={openCart}
              whileTap={{ scale: 0.94 }}
              aria-label={`${brand.navigation.cartLabel} (${itemCount})`}
              className="relative inline-flex h-10 items-center gap-2 rounded-full border border-hairline bg-warm-white/85 px-3.5 text-sm font-medium text-deep-forest transition hover:border-forest/30 hover:bg-warm-white"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
              <motion.span
                key={itemCount}
                initial={{ scale: 0.75, opacity: 0.6 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                className="inline-flex min-w-[20px] items-center justify-center rounded-full bg-forest px-1.5 py-0.5 text-[11px] font-semibold leading-none text-warm-white"
              >
                {itemCount}
              </motion.span>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-deep-forest/40 backdrop-blur-xs md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.aside
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-80 max-w-[85vw] flex-col justify-between bg-cream p-6 shadow-floating"
            >
              <div>
                <div className="flex items-center justify-between border-b border-hairline pb-4">
                  <div className="flex items-center gap-2 text-deep-forest">
                    <Leaf className="h-4 w-4 text-forest" aria-hidden="true" />
                    <span className="text-sm font-semibold uppercase tracking-[0.22em]">
                      {brand.logoText}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label={brand.navigation.menuCloseLabel}
                    className="rounded-full p-2 text-deep-forest transition hover:bg-soft-sage/60"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile links" className="mt-8 flex flex-col gap-2">
                  {brand.navigation.links.map((link) => {
                    const isActive = activeSection === link.sectionId;
                    return (
                      <a
                        key={link.sectionId}
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.sectionId)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`rounded-2xl px-4 py-3 font-serif text-2xl font-light transition ${
                          isActive
                            ? 'bg-soft-sage/75 text-deep-forest'
                            : 'text-deep-forest/80 hover:bg-soft-sage/40 hover:text-deep-forest'
                        }`}
                      >
                        {link.label}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-hairline pt-5 text-xs text-muted-ink">
                <p className="font-medium text-deep-forest">{brand.brandName}</p>
                <p className="mt-1">{brand.tagline}</p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
