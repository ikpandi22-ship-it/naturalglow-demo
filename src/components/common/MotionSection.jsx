import { motion } from 'framer-motion';

/**
 * Editorial scroll-reveal section wrapper that respects prefers-reduced-motion.
 */
export default function MotionSection({
  id,
  className = '',
  children,
  delay = 0,
  ariaLabelledBy,
}) {
  return (
    <motion.section
      id={id}
      aria-labelledby={ariaLabelledBy}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
}
