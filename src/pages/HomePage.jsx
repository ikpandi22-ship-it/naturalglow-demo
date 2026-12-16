import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import brand from '../config/brand';
import useProducts from '../hooks/useProducts';
import DemoRibbon from '../components/layout/DemoRibbon';
import Navbar from '../components/layout/Navbar';
import SearchOverlay from '../components/layout/SearchOverlay';
import Footer from '../components/layout/Footer';
import HeroSection from '../components/sections/HeroSection';
import CategorySection from '../components/sections/CategorySection';
import ShopSection from '../components/sections/ShopSection';
import WhyChooseUsSection from '../components/sections/WhyChooseUsSection';
import AboutSection from '../components/sections/AboutSection';
import IngredientsSection from '../components/sections/IngredientsSection';
import ReviewsSection from '../components/sections/ReviewsSection';
import InstagramGallerySection from '../components/sections/InstagramGallerySection';
import FaqSection from '../components/sections/FaqSection';
import CtaBandSection from '../components/sections/CtaBandSection';
import FloatingWhatsAppButton from '../components/common/FloatingWhatsAppButton';
import Toast from '../components/common/Toast';

// Code-split modal and drawer so initial bundle stays lean
const ProductModal = lazy(() => import('../components/shop/ProductModal'));
const CartDrawer = lazy(() => import('../components/cart/CartDrawer'));

const TRACKED_SECTIONS = ['home', 'shop', 'about', 'contact'];

export default function HomePage({ initialSection }) {
  const {
    allProducts,
    categories,
    filteredProducts,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    resetFilters,
  } = useProducts();

  const [activeProduct, setActiveProduct] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(initialSection || 'home');

  const featuredProduct = useMemo(
    () =>
      allProducts.find((item) => item.id === brand.hero.featuredProductId) ||
      allProducts[0],
    [allProducts]
  );

  const scrollToSection = useCallback((sectionId) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Scroll to section when navigated via direct route (/shop, /about, /contact)
  useEffect(() => {
    if (!initialSection || initialSection === 'home') return;
    const timer = setTimeout(() => {
      scrollToSection(initialSection);
    }, 100);
    return () => clearTimeout(timer);
  }, [initialSection, scrollToSection]);

  // Update active navbar link based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const scrollMarker = window.scrollY + 140;
      let current = 'home';

      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }

      // Highlight Contact when near page bottom
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCategorySelect = useCallback(
    (categoryId) => {
      setSelectedCategory(categoryId);
      scrollToSection('shop');
    },
    [setSelectedCategory, scrollToSection]
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen bg-cream text-deep-forest"
    >
      <DemoRibbon />

      <Navbar
        activeSection={activeSection}
        onNavigateSection={scrollToSection}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main id="main-content">
        <HeroSection
          featuredProduct={featuredProduct}
          onExploreProducts={() => scrollToSection('shop')}
          onShopBestsellers={() => handleCategorySelect('all')}
          onSelectProduct={setActiveProduct}
        />

        <CategorySection
          categories={categories}
          onSelectCategory={handleCategorySelect}
        />

        <ShopSection
          categories={categories}
          products={filteredProducts}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onResetFilters={resetFilters}
          onSelectProduct={setActiveProduct}
        />

        <WhyChooseUsSection />

        <AboutSection />

        <IngredientsSection />

        <ReviewsSection />

        <InstagramGallerySection />

        <FaqSection />

        <CtaBandSection />
      </main>

      <Footer
        categories={categories}
        onNavigateSection={scrollToSection}
        onSelectCategory={handleCategorySelect}
      />

      <FloatingWhatsAppButton />

      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        products={allProducts}
        onSelectProduct={setActiveProduct}
      />

      <Suspense fallback={null}>
        <ProductModal
          product={activeProduct}
          onClose={() => setActiveProduct(null)}
        />
        <CartDrawer />
      </Suspense>

      <Toast />
    </motion.div>
  );
}
