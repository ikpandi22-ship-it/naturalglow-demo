import { useMemo, useState } from 'react';
import productsData from '../data/products.json';
import categoriesData from '../data/categories.json';

/**
 * Manages product catalog filtering, live search, sorting, and category counts.
 */
export function useProducts() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const categoryCounts = useMemo(() => {
    const counts = {};
    productsData.forEach((product) => {
      counts[product.category] = (counts[product.category] || 0) + 1;
    });
    return counts;
  }, []);

  const categories = useMemo(
    () =>
      categoriesData.map((category) => ({
        ...category,
        count: categoryCounts[category.id] || 0,
      })),
    [categoryCounts]
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matches = productsData.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        product.name,
        product.categoryLabel,
        product.shortDescription,
        ...(product.keyIngredients || []),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });

    const sorted = [...matches];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    } else {
      sorted.sort((a, b) => (a.featuredOrder || 99) - (b.featuredOrder || 99));
    }

    return sorted;
  }, [selectedCategory, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  return {
    allProducts: productsData,
    categories,
    filteredProducts,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    resetFilters,
  };
}

export default useProducts;
