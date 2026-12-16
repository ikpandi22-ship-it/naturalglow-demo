import { useState } from 'react';
import { Leaf, Search, SlidersHorizontal, X } from 'lucide-react';
import brand from '../../config/brand';
import useCart from '../../hooks/useCart';
import MotionSection from '../common/MotionSection';
import SectionHeading from '../common/SectionHeading';
import ProductCard from '../shop/ProductCard';

/**
 * Main Shop / Bestsellers section with search, category filter pills,
 * sort dropdown, 8-product responsive grid, and graceful empty state.
 */
export default function ShopSection({
  categories,
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onResetFilters,
  onSelectProduct,
}) {
  const { addItem } = useCart();
  const [wishlistIds, setWishlistIds] = useState(() => new Set());

  const toggleWishlist = (productId) => {
    setWishlistIds((prev) => {
      const next = new Set(prev);
      if (next.has(productId)) {
        next.delete(productId);
      } else {
        next.add(productId);
      }
      return next;
    });
  };

  return (
    <MotionSection
      id="shop"
      ariaLabelledBy="shop-heading"
      className="section-padding bg-warm-white/60"
    >
      <div className="container-editorial">
        <SectionHeading
          id="shop-heading"
          eyebrow={brand.sections.shop.eyebrow}
          title={brand.sections.shop.title}
          subtitle={brand.sections.shop.subtitle}
        />

        {/* Filter & Search Toolbar */}
        <div className="mt-10 flex flex-col gap-4 rounded-card border border-hairline bg-warm-white p-4 shadow-2xs lg:flex-row lg:items-center lg:justify-between lg:px-5">
          {/* Category Pills */}
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => onSelectCategory('all')}
              className={`rounded-full px-4 py-2 text-xs font-medium transition sm:text-[13px] ${
                selectedCategory === 'all'
                  ? 'bg-forest text-warm-white'
                  : 'border border-hairline bg-cream/60 text-deep-forest hover:bg-soft-sage/55'
              }`}
            >
              {brand.sections.shop.allCategoryLabel}
            </button>

            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition sm:text-[13px] ${
                    active
                      ? 'bg-forest text-warm-white'
                      : 'border border-hairline bg-cream/60 text-deep-forest hover:bg-soft-sage/55'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Search Input & Sort Select */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-56">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-ink"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={brand.sections.shop.searchPlaceholder}
                aria-label={brand.sections.shop.searchPlaceholder}
                className="w-full rounded-full border border-hairline bg-cream/55 py-2 pl-9 pr-8 text-xs text-deep-forest placeholder:text-muted-ink/75 focus:border-forest focus:bg-warm-white focus:outline-none sm:text-[13px]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-muted-ink hover:text-deep-forest"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="relative flex items-center">
              <SlidersHorizontal
                className="pointer-events-none absolute left-3.5 h-3.5 w-3.5 text-muted-ink"
                aria-hidden="true"
              />
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
                aria-label="Sort products"
                className="w-full appearance-none rounded-full border border-hairline bg-cream/55 py-2 pl-9 pr-8 text-xs font-medium text-deep-forest focus:border-forest focus:bg-warm-white focus:outline-none sm:w-auto sm:text-[13px]"
              >
                {brand.sections.shop.sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {products.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-card-lg border border-hairline bg-warm-white px-6 py-16 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-soft-sage text-forest">
              <Leaf className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-normal text-deep-forest">
              {brand.sections.shop.emptyTitle}
            </h3>
            <p className="mt-1.5 max-w-md text-sm text-muted-ink">
              {brand.sections.shop.emptySubtitle}
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 rounded-full bg-forest px-6 py-2.5 text-xs font-medium text-warm-white transition hover:bg-deep-forest"
            >
              {brand.sections.shop.resetLabel}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                index={idx}
                isWishlisted={wishlistIds.has(product.id)}
                onToggleWishlist={toggleWishlist}
                onQuickView={onSelectProduct}
                onAddToCart={addItem}
              />
            ))}
          </div>
        )}
      </div>
    </MotionSection>
  );
}
