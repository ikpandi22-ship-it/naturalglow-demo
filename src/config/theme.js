/**
 * Central Theme Configuration
 * ---------------------------
 * Edit any hex color below to completely re-skin the storefront.
 * applyTheme() converts these hex colors to RGB triplets and injects them
 * as CSS variables on :root so Tailwind utilities and opacity modifiers
 * automatically reflect your brand palette.
 */
export const theme = {
  colors: {
    cream: '#F7F3EA',
    warmWhite: '#FFFDF8',
    sage: '#A8B89A',
    softSage: '#E3EADB',
    forest: '#2F4A3A',
    deepForest: '#1E3328',
    gold: '#B89B5E',
    mutedInk: '#4D5F53',
    hairline: '#E4DDD0',
  },
};

/**
 * Converts a 6-digit hex color string into space-separated RGB channels.
 */
function hexToRgbTriplet(hex) {
  const cleaned = hex.replace('#', '').trim();
  if (cleaned.length !== 6) return '47 74 58';
  const r = parseInt(cleaned.slice(0, 2), 16);
  const g = parseInt(cleaned.slice(2, 4), 16);
  const b = parseInt(cleaned.slice(4, 6), 16);
  return `${r} ${g} ${b}`;
}

/**
 * Injects theme colors onto document.documentElement as CSS custom properties.
 */
export function applyTheme(activeTheme = theme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const { colors } = activeTheme;

  const variableMap = {
    '--color-cream': colors.cream,
    '--color-warm-white': colors.warmWhite,
    '--color-sage': colors.sage,
    '--color-soft-sage': colors.softSage,
    '--color-forest': colors.forest,
    '--color-deep-forest': colors.deepForest,
    '--color-gold': colors.gold,
    '--color-muted-ink': colors.mutedInk,
    '--color-hairline': colors.hairline,
  };

  Object.entries(variableMap).forEach(([cssVar, hexValue]) => {
    root.style.setProperty(cssVar, hexToRgbTriplet(hexValue));
    root.style.setProperty(`${cssVar}-hex`, hexValue);
  });
}

export default theme;
