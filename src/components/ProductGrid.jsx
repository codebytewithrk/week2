import React from 'react';
import ProductCard from './ProductCard';
import { HelpCircle } from 'lucide-react';

export default function ProductGrid({ products, onAddToCart, resetFilters }) {
  if (products.length === 0) {
    return (
      <div className="no-results">
        <div className="no-results-icon-wrapper">
          <HelpCircle className="no-results-icon" />
        </div>
        <h3>No Products Found</h3>
        <p>We couldn't find any products matching your current filters. Try widening your criteria or resetting your selections.</p>
        <button className="reset-view-btn" onClick={resetFilters}>
          Reset All Filters
        </button>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}
