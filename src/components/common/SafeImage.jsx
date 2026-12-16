import { useEffect, useState } from 'react';
import { Leaf } from 'lucide-react';

/**
 * Image wrapper enforcing lazy loading, explicit dimensions/aspect ratio,
 * and a serene sage-toned botanical fallback so no broken image ever shows.
 */
export default function SafeImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  width,
  height,
  aspectClass = '',
  fallbackLabel,
}) {
  const [hasError, setHasError] = useState(!src);

  useEffect(() => {
    setHasError(!src);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'Botanical product visual'}
        className={`flex flex-col items-center justify-center bg-soft-sage/75 text-forest/65 ${aspectClass} ${wrapperClassName} ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-forest/15 bg-warm-white/70">
          <Leaf className="h-5 w-5 text-forest/70" strokeWidth={1.5} aria-hidden="true" />
        </div>
        {fallbackLabel && (
          <span className="mt-2 px-3 text-center text-xs font-medium tracking-wide text-forest/70">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      width={width}
      height={height}
      onError={() => setHasError(true)}
      className={`${aspectClass} ${className}`}
    />
  );
}
