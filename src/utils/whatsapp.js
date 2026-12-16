import brand from '../config/brand.js';

/**
 * Sanitizes the configured WhatsApp phone number to digits only.
 */
function getCleanPhoneNumber() {
  return String(brand.whatsappNumber || '').replace(/\D/g, '');
}

/**
 * Builds a wa.me URL for any plain-text message.
 */
export function buildWhatsAppUrl(message) {
  const phone = getCleanPhoneNumber();
  const encoded = encodeURIComponent(message || '');
  return `https://wa.me/${phone}?text=${encoded}`;
}

/**
 * Builds the formatted WhatsApp order message from the current cart items.
 * Returns null if the cart is empty so callers can block empty orders.
 */
export function buildCartWhatsAppUrl(items, subtotal) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  const lines = items.map((item, idx) => {
    const lineTotal = item.price * item.quantity;
    return `${idx + 1}. ${item.name} × ${item.quantity} — ${brand.currencySymbol}${lineTotal}`;
  });

  const message = [
    brand.cart.whatsappGreeting,
    ...lines,
    `Total: ${brand.currencySymbol}${subtotal}`,
    'Name: ',
    'Address: ',
    brand.cart.whatsappClosing,
  ].join('\n');

  return buildWhatsAppUrl(message);
}

/**
 * Builds a pre-filled WhatsApp order link for a single product from the product detail modal.
 */
export function buildProductWhatsAppUrl(product, quantity = 1) {
  if (!product) return null;
  const qty = Math.max(1, Number(quantity) || 1);
  const total = product.price * qty;

  const message = [
    brand.cart.whatsappGreeting,
    `1. ${product.name} × ${qty} — ${brand.currencySymbol}${total}`,
    `Total: ${brand.currencySymbol}${total}`,
    'Name: ',
    'Address: ',
    brand.cart.whatsappClosing,
  ].join('\n');

  return buildWhatsAppUrl(message);
}
