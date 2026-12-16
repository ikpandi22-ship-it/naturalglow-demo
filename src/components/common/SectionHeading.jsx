/**
 * Consistent editorial section heading with optional eyebrow and subtitle.
 */
export default function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}) {
  const alignClasses =
    align === 'left'
      ? 'text-left items-start'
      : 'text-center items-center mx-auto max-w-2xl';

  return (
    <div className={`flex flex-col ${alignClasses}`}>
      {eyebrow && (
        <span
          className={`text-xs font-medium uppercase tracking-[0.22em] ${
            light ? 'text-soft-sage/90' : 'text-forest/80'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        id={id}
        className={`mt-2.5 font-serif text-[32px] font-light leading-[1.15] tracking-tight sm:text-[40px] ${
          light ? 'text-warm-white' : 'text-deep-forest'
        }`}
      >
        {title}
      </h2>
      <div
        aria-hidden="true"
        className={`mt-4 h-px w-12 ${light ? 'bg-gold/70' : 'bg-gold/80'}`}
      />
      {subtitle && (
        <p
          className={`mt-4 text-sm leading-relaxed sm:text-base ${
            light ? 'text-warm-white/80' : 'text-muted-ink'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
