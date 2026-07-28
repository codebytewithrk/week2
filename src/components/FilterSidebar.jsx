import React from 'react';
import { Filter, RotateCcw } from 'lucide-react';

export default function FilterSidebar({
  selectedCategories,
  setSelectedCategories,
  selectedPriceRanges,
  setSelectedPriceRanges,
  availableCategories,
  priceRanges,
  resetFilters,
  totalResults
}) {
  const handleCategoryChange = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter(c => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const handlePriceRangeChange = (rangeId) => {
    if (selectedPriceRanges.includes(rangeId)) {
      setSelectedPriceRanges(selectedPriceRanges.filter(id => id !== rangeId));
    } else {
      setSelectedPriceRanges([...selectedPriceRanges, rangeId]);
    }
  };

  const isAnyFilterActive = selectedCategories.length > 0 || selectedPriceRanges.length > 0;

  return (
    <aside className="filter-sidebar">
      <div className="sidebar-header">
        <div className="sidebar-title">
          <Filter className="sidebar-icon" />
          <h2>Filters</h2>
        </div>
        {isAnyFilterActive && (
          <button className="reset-btn" onClick={resetFilters}>
            <RotateCcw className="reset-icon" />
            Clear
          </button>
        )}
      </div>

      <div className="filter-section">
        <h3 className="filter-section-title">Categories</h3>
        <div className="filter-options">
          {availableCategories.map((category) => (
            <label key={category} className="checkbox-label">
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => handleCategoryChange(category)}
                className="custom-checkbox"
              />
              <span className="checkbox-text">{category}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h3 className="filter-section-title">Price Range</h3>
        <div className="filter-options">
          {priceRanges.map((range) => (
            <label key={range.id} className="checkbox-label">
              <input
                type="checkbox"
                checked={selectedPriceRanges.includes(range.id)}
                onChange={() => handlePriceRangeChange(range.id)}
                className="custom-checkbox"
              />
              <span className="checkbox-text">{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">
        <span className="results-count">Showing <strong>{totalResults}</strong> products</span>
      </div>
    </aside>
  );
}
