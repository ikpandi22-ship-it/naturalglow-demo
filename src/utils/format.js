import brand from '../config/brand.js';

/**
 * Formats a numeric price using the currency symbol configured in brand.js.
 */
export function formatPrice(amount, currency = brand.currencySymbol) {
  const num = Number(amount) || 0;
  return `${currency}${num.toLocaleString('en-IN')}`;
}
