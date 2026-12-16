import { createContext, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import brand from '../config/brand';

export const CartContext = createContext(null);

function loadStoredCart() {
  try {
    const raw = window.localStorage.getItem(brand.storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.price === 'number' &&
        typeof item.quantity === 'number' &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

function saveStoredCart(items) {
  try {
    window.localStorage.setItem(brand.storageKey, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private-mode errors safely
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => loadStoredCart());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    saveStoredCart(items);
  }, [items]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message, tone = 'success') => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), message, tone });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast(null);
  }, []);

  const addItem = useCallback(
    (product, quantity = 1) => {
      if (!product) return;
      const qty = Math.max(1, Number(quantity) || 1);

      setItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.id === product.id);
        if (existingIndex > -1) {
          return prev.map((item, idx) =>
            idx === existingIndex ? { ...item, quantity: item.quantity + qty } : item
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            size: product.size,
            image: product.images?.[0] || '',
            imageAlt: product.name,
            quantity: qty,
          },
        ];
      });

      showToast(`${product.name} ${brand.cart.addedToastSuffix}`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((productId, nextQuantity) => {
    const qty = Number(nextQuantity);
    if (Number.isNaN(qty)) return;

    setItems((prev) => {
      if (qty <= 0) {
        return prev.filter((item) => item.id !== productId);
      }
      return prev.map((item) =>
        item.id === productId ? { ...item, quantity: qty } : item
      );
    });
  }, []);

  const removeItem = useCallback((productId) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const toggleCart = useCallback(() => setIsCartOpen((prev) => !prev), []);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      isCartOpen,
      toast,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      toggleCart,
      showToast,
      dismissToast,
    }),
    [
      items,
      itemCount,
      subtotal,
      isCartOpen,
      toast,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      toggleCart,
      showToast,
      dismissToast,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
