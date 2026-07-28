import React from 'react';
import { ShoppingCart, Moon, Sun, Sparkles, User } from 'lucide-react';

export default function Header({ isDarkMode, setIsDarkMode, cartCount }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-section">
          <div className="logo-icon-wrapper">
            <Sparkles className="logo-icon" />
          </div>
          <h1>Bazaar<span className="accent-text">Express</span></h1>
        </div>

        <div className="header-actions">
          <button 
            className="theme-toggle-btn" 
            onClick={() => setIsDarkMode(!isDarkMode)}
            aria-label="Toggle Theme"
          >
            {isDarkMode ? <Sun className="action-icon" /> : <Moon className="action-icon" />}
          </button>
          
          <div className="cart-badge-container">
            <button className="cart-btn" aria-label="View Cart">
              <ShoppingCart className="action-icon" />
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </button>
          </div>

          <div className="user-profile">
            <User className="action-icon" />
            <span className="user-name">Rajesh Kumar</span>
          </div>
        </div>
      </div>
    </header>
  );
}
