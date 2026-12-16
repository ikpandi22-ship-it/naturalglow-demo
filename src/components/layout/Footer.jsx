import { useState } from 'react';
import { Facebook, Instagram, Leaf, Mail, MapPin, Phone } from 'lucide-react';
import brand from '../../config/brand';
import useCart from '../../hooks/useCart';

/**
 * Deep forest editorial footer with links, categories, contact details,
 * UI-only newsletter form with toast confirmation, and demo disclaimer.
 */
export default function Footer({ categories, onNavigateSection, onSelectCategory }) {
  const [emailInput, setEmailInput] = useState('');
  const { showToast } = useCart();

  const handleNewsletterSubmit = (event) => {
    event.preventDefault();
    if (!emailInput.trim() || !emailInput.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    setEmailInput('');
    showToast(brand.footer.newsletterSuccess);
  };

  return (
    <footer id="contact" className="bg-deep-forest text-warm-white">
      <div className="container-editorial py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('home');
              }}
              className="inline-flex items-center gap-2 text-warm-white"
            >
              <Leaf className="h-4 w-4 text-sage" strokeWidth={1.75} aria-hidden="true" />
              <span className="text-base font-semibold uppercase tracking-[0.24em]">
                {brand.logoText}
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-warm-white/75">
              {brand.footer.brandDescription}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${brand.brandName} Instagram`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-warm-white/20 text-warm-white/85 transition hover:border-warm-white/50 hover:bg-warm-white/10 hover:text-warm-white"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={brand.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${brand.brandName} Facebook`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-warm-white/20 text-warm-white/85 transition hover:border-warm-white/50 hover:bg-warm-white/10 hover:text-warm-white"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-soft-sage">
              {brand.footer.quickLinksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-warm-white/80">
              {brand.navigation.links.map((link) => (
                <li key={link.sectionId}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(link.sectionId);
                    }}
                    className="transition hover:text-warm-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-soft-sage">
              {brand.footer.categoriesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-warm-white/80">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="text-left transition hover:text-warm-white"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-soft-sage">
              {brand.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-warm-white/80">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                <a href={`mailto:${brand.email}`} className="break-all transition hover:text-warm-white">
                  {brand.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                <span>{brand.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                <span>{brand.address}</span>
              </li>
            </ul>

            <div className="mt-7 border-t border-warm-white/12 pt-6">
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-soft-sage">
                {brand.footer.newsletterTitle}
              </h4>
              <p className="mt-1.5 text-xs text-warm-white/75">
                {brand.footer.newsletterSubtitle}
              </p>
              <form onSubmit={handleNewsletterSubmit} className="mt-3 flex gap-2">
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder={brand.footer.newsletterPlaceholder}
                  aria-label={brand.footer.newsletterPlaceholder}
                  className="min-w-0 flex-1 rounded-full border border-warm-white/20 bg-warm-white/8 px-4 py-2 text-xs text-warm-white placeholder:text-warm-white/55 focus:border-sage focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-soft-sage px-4 py-2 text-xs font-medium text-deep-forest transition hover:bg-warm-white"
                >
                  {brand.footer.newsletterButton}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Demo Notice */}
        <div className="mt-12 flex flex-col gap-3 border-t border-warm-white/12 pt-7 text-xs text-warm-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>{brand.footer.copyright}</p>
          <p className="text-warm-white/80">{brand.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
