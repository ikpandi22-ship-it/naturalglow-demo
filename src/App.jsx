import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import brand from './config/brand';
import { applyTheme } from './config/theme';
import { CartProvider } from './context/CartContext';
import HomePage from './pages/HomePage';

/**
 * Root application component applying centralized theme tokens,
 * reduced-motion preferences, cart context, and SPA routes.
 */
export default function App() {
  useEffect(() => {
    applyTheme();
    document.title = brand.seo.title;
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage initialSection="home" />} />
            <Route path="/shop" element={<HomePage initialSection="shop" />} />
            <Route path="/about" element={<HomePage initialSection="about" />} />
            <Route path="/contact" element={<HomePage initialSection="contact" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </MotionConfig>
  );
}
