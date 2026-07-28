import React from 'react';
import { Search, ArrowUpDown, X } from 'lucide-react';

export default function SearchBar({
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  selectedCategories,
  setSelectedCategories,
  availableCategories
}) {
  const handleQuickTagClick = (category) => {
    if (category === 'All') {
      setSelectedCategories([]);
    } else {
      setSelectedCategories([category]);
    }
  };

  return (
    <div className="search-bar-container">
      <div className="search-and-sort">
        <div className="search-input-wrapper">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search products by name, description, or tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button 
              className="clear-search-btn" 
              onClick={() => setSearchQuery('')}
              aria-label="Clear Search"
            >
              <X className="clear-search-icon" />
            </button>
          )}
        </div>

        <div className="sort-wrapper">
          <ArrowUpDown className="sort-icon" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
            aria-label="Sort products"
          >
            <option value="featured">Sort by: Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <div className="quick-tags">
        <span className="quick-tags-label">Quick Filter:</span>
        <button
          className={`tag-chip ${selectedCategories.length === 0 ? 'active' : ''}`}
          onClick={() => handleQuickTagClick('All')}
        >
          All
        </button>
        {availableCategories.map((cat) => (
          <button
            key={cat}
            className={`tag-chip ${selectedCategories.length === 1 && selectedCategories[0] === cat ? 'active' : ''}`}
            onClick={() => handleQuickTagClick(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
