import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Heart, Plus, Star } from 'lucide-react';
import brand from '../../config/brand';
import { formatPrice } from '../../utils/format';
import SafeImage from '../common/SafeImage';

/**
 * Editorial product card featuring secondary image hover-swap,
 * quick-view eye trigger, wishlist heart toggle, and Add to Cart action.
 */
export default function ProductCard({
  product,
  index,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}) {
  const [isHovered, setIsHovered] = useState(false);

  const primaryImage = product.images?.[0];
  const secondaryImage = product.images?.[1] || primaryImage;
  const activeImage = isHovered ? secondaryImage : primaryImage;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.28) }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group flex flex-col overflow-hidden rounded-card border border-hairline bg-warm-white shadow-soft transition-shadow duration-300 hover:shadow-soft-hover"
    >
      {/* Image Frame */}
      <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-soft-sage/35">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`View details for ${product.name}`}
          className="block h-full w-full text-left"
        >
          <SafeImage
            src={activeImage}
            alt={product.name}
            width={520}
            height={560}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </button>

        {/* Category Badge */}
        <span className="pointer-events-none absolute left-3.5 top-3.5 rounded-full border border-hairline/80 bg-warm-white/92 px-3 py-1 text-[11px] font-medium tracking-wide text-deep-forest backdrop-blur-xs">
          {product.categoryLabel}
        </span>

        {/* Wishlist & Quick-View Actions */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <motion.button
            type="button"
            whileTap={{ scale: 0.88 }}
            onClick={() => onToggleWishlist(product.id)}
            aria-label={`${brand.sections.shop.wishlistLabel}: ${product.name}`}
            aria-pressed={isWishlisted}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-xs transition ${
              isWishlisted
                ? 'border-forest bg-forest text-warm-white'
                : 'border-hairline bg-warm-white/92 text-deep-forest hover:bg-warm-white'
            }`}
          >
            <Heart
              className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.88 }}
            onClick={() => onQuickView(product)}
            aria-label={`${brand.sections.shop.quickViewLabel}: ${product.name}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-warm-white/92 text-deep-forest backdrop-blur-xs transition hover:bg-warm-white"
          >
            <Eye className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </motion.button>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-muted-ink">
            <span>{product.size}</span>
            <span className="inline-flex items-center gap-1 font-medium text-deep-forest">
              <Star className="h-3.5 w-3.5 fill-gold text-gold" aria-hidden="true" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <h3 className="mt-1.5 font-serif text-[22px] font-normal leading-snug text-deep-forest">
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="text-left transition-colors hover:text-forest"
            >
              {product.name}
            </button>
          </h3>

          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-ink sm:text-[13px]">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-hairline/80 pt-3.5">
          <span className="text-base font-semibold text-deep-forest">
            {formatPrice(product.price)}
          </span>

          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => onAddToCart(product, 1)}
            className="inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-xs font-medium text-warm-white transition hover:bg-deep-forest"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{brand.sections.shop.addToCartLabel}</span>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
