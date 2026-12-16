import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

/**
 * Accesses shopping bag state, persistence helpers, and toast feedback.
 */
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

export default useCart;
