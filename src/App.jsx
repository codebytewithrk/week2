import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import FilterSidebar from './components/FilterSidebar';
import SearchBar from './components/SearchBar';
import ProductGrid from './components/ProductGrid';
import { productsData } from './data/products';
import './App.css';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState([]);
  const [sortBy, setSortBy] = useState('featured');
  const [cartCount, setCartCount] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Unique categories list from our data
  const availableCategories = ['Electronics', 'Clothing', 'Groceries'];

  // Price range definitions
  const priceRanges = [
    { id: 'below-500', label: 'Below ₹500', min: 0, max: 499.99 },
    { id: '500-2000', label: '₹500 - ₹2,000', min: 500, max: 2000 },
    { id: 'above-2000', label: 'Above ₹2,000', min: 2000.01, max: Infinity }
  ];

  // Sync theme to document element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Handle adding items to cart
  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
  };

  // Reset all search and filter conditions
  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setSelectedPriceRanges([]);
    setSortBy('featured');
  };

  // Filter and sort products
  const filteredProducts = productsData
    .filter((product) => {
      // 1. Search Query Filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        const matchesCat = product.category.toLowerCase().includes(query);
        const matchesTag = product.tag ? product.tag.toLowerCase().includes(query) : false;
        
        if (!matchesName && !matchesDesc && !matchesCat && !matchesTag) {
          return false;
        }
      }

      // 2. Category Filter
      if (selectedCategories.length > 0) {
        if (!selectedCategories.includes(product.category)) {
          return false;
        }
      }

      // 3. Price Range Filter
      if (selectedPriceRanges.length > 0) {
        const matchesAnyPriceRange = selectedPriceRanges.some((rangeId) => {
          const rangeRule = priceRanges.find(r => r.id === rangeId);
          if (!rangeRule) return false;
          return product.price >= rangeRule.min && product.price <= rangeRule.max;
        });

        if (!matchesAnyPriceRange) {
          return false;
        }
      }

      return true;
    })
    .sort((a, b) => {
      // 4. Sorting Logic
      if (sortBy === 'price-low') {
        return a.price - b.price;
      }
      if (sortBy === 'price-high') {
        return b.price - a.price;
      }
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      return 0; // 'featured' (maintain original array order)
    });

  return (
    <div className="app-layout">
      <Header 
        isDarkMode={isDarkMode} 
        setIsDarkMode={setIsDarkMode} 
        cartCount={cartCount} 
      />

      <main className="main-content">
        <div className="container">
          <div className="layout-grid">
            <FilterSidebar
              selectedCategories={selectedCategories}
              setSelectedCategories={setSelectedCategories}
              selectedPriceRanges={selectedPriceRanges}
              setSelectedPriceRanges={setSelectedPriceRanges}
              availableCategories={availableCategories}
              priceRanges={priceRanges}
              resetFilters={resetFilters}
              totalResults={filteredProducts.length}
            />

            <div className="products-section">
              <SearchBar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                sortBy={sortBy}
                setSortBy={setSortBy}
                selectedCategories={selectedCategories}
                setSelectedCategories={setSelectedCategories}
                availableCategories={availableCategories}
              />

              <ProductGrid
                products={filteredProducts}
                onAddToCart={handleAddToCart}
                resetFilters={resetFilters}
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <div className="container footer-content">
          <p>© 2026 BazaarExpress. Crafted for premium, instant shopping experiences.</p>
        </div>
      </footer>
    </div>
  );
}
