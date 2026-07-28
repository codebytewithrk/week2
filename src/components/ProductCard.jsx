import React, { useState } from 'react';
import { Star, Check, Plus } from 'lucide-react';

export default function ProductCard({ product, onAddToCart }) {
  const [isAdding, setIsAdding] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddClick = () => {
    setIsAdding(true);
    // Simulate API call for adding to cart
    setTimeout(() => {
      setIsAdding(false);
      setIsAdded(true);
      onAddToCart();
      // Reset back to original state after 2 seconds
      setTimeout(() => {
        setIsAdded(false);
      }, 2000);
    }, 800);
  };

  // Select class based on category for dynamic theme colors
  const getCategoryClass = (category) => {
    switch (category) {
      case 'Electronics':
        return 'cat-electronics';
      case 'Clothing':
        return 'cat-clothing';
      case 'Groceries':
        return 'cat-groceries';
      default:
        return 'cat-default';
    }
  };

  // Format currency to Indian format
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className={`product-card ${getCategoryClass(product.category)}`}>
      {product.tag && (
        <span className="product-badge">
          {product.tag}
        </span>
      )}
      
      {/* Visual illustration slot representing the product */}
      <div className="product-visual">
        <div className="product-glow"></div>
        <div className="product-icon-box">
          <span className="visual-icon">
            {product.category === 'Electronics' && '🔌'}
            {product.category === 'Clothing' && '👕'}
            {product.category === 'Groceries' && '🍎'}
          </span>
        </div>
        <span className="product-category-label">{product.category}</span>
      </div>

      <div className="product-info">
        <div className="rating-row">
          <div className="stars-wrapper">
            <Star className="star-icon filled" />
            <span className="rating-value">{product.rating.toFixed(1)}</span>
          </div>
          <span className="reviews-count">({product.reviews})</span>
        </div>

        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>

        <div className="price-and-action">
          <div className="price-tag">
            <span className="currency-symbol"></span>
            <span className="price-amount">{formatPrice(product.price)}</span>
          </div>

          <button 
            className={`add-to-cart-btn ${isAdded ? 'added' : ''} ${isAdding ? 'adding' : ''}`}
            onClick={handleAddClick}
            disabled={isAdding}
            aria-label={`Add ${product.name} to cart`}
          >
            {isAdding ? (
              <span className="spinner"></span>
            ) : isAdded ? (
              <>
                <Check className="btn-icon" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="btn-icon" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
