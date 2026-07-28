# BazaarExpress | Dynamic Product Search & Filtering

BazaarExpress is a high-fidelity, premium React.js e-commerce catalog featuring real-time product search, category filtering, price range selector, sorting capabilities, and a seamless light/dark mode experience.

This application is built using **React 19**, **Vite**, **Vanilla CSS**, and **Lucide Icons** to deliver a responsive, zero-page-reload experience that simulates real-world SaaS and e-commerce platforms.

---

## 🚀 Live Local Verification

The application is running and accessible locally:
👉 **[http://localhost:5173/](http://localhost:5173/)**

---

## 🛠️ Tech Stack & Libraries
*   **Core Framework**: React 19 (scaffolded via Vite for fast hot-module reloading and rapid build times)
*   **Styling**: Pure CSS Variables (custom HSL color palette, dark mode support, glassmorphism, responsive grids, and micro-animations)
*   **Icons**: `lucide-react` (clean, responsive SVG icons)

---

## 🧩 Architectural Design & Approach

To ensure maintainability, readability, and modularity, the codebase is structured into single-responsibility React components:

1.  **State Management & Data Flow**: 
    All core states (such as query strings, selected category arrays, price ranges, sort rules, cart metrics, and active theme switches) reside in the parent component `src/App.jsx`. Subcomponents communicate using standard unidirectional data flow via callbacks (`setSelectedCategories`, `onAddToCart`, etc.). This eliminates redundant side-effects and ensures the filters apply in real-time instantly without reloads.
2.  **Filter Logic**:
    *   **Search Filter**: Compares the user search query against the product name, description, tags, and category names (case-insensitive matches).
    *   **Category Filter**: Uses multi-select checkbox logic. Selecting multiple categories displays products from all selected categories.
    *   **Price Filter**: Classifies products into three distinct price tiers:
        *   **Below ₹500** (e.g., Tata Sampann Turmeric, Godrej Aer Gel)
        *   **₹500 - ₹2,000** (e.g., Amrut Basmati Rice, boAt Rockerz, OnePlus Bullets)
        *   **Above ₹2,000** (e.g., Raymond Wool Blazer, Noise Smartwatch)
    *   **Sort Function**: Supports ordering by relevance (Featured), price ascending (Low to High), price descending (High to Low), and user satisfaction (Top Rated).
3.  **UI/UX Micro-Interactions**:
    *   **Add to Cart Button**: When clicked, the button changes states dynamically (Idle ➔ Adding spinner ➔ Added checkmark with success background color) before resetting back to the idle state.
    *   **Theme Toggle**: Fully fluid dark/light transition utilizing modern HSL variable mapping. Persistent theme selection cached to browser `localStorage`.
    *   **Zero State**: The grid renders an interactive "No Results Found" illustration if filters do not yield matches, allowing the user to reset filters in a single click.

---

## 📂 Project Directory Structure

```text
├── index.html          # HTML entrypoint with metadata
├── package.json        # NPM dependencies and scripts
├── vite.config.js      # Vite compilation configuration
├── src/
│   ├── main.jsx        # App mounting and React Dom configuration
│   ├── App.jsx         # App state manager and orchestrator
│   ├── App.css         # Reset stylesheet
│   ├── index.css       # Design tokens, theme variables, and global classes
│   ├── data/
│   │   └── products.js # Indian product catalog dataset (13 premium products)
│   └── components/
│       ├── Header.jsx         # Brand bar with dark toggle and cart badge
│       ├── FilterSidebar.jsx  # Multi-select category and price checkboxes
│       ├── SearchBar.jsx      # Keyword input, sorting, and quick filters
│       ├── ProductGrid.jsx    # Responsive grid and search zero-state
│       └── ProductCard.jsx    # Individual cards, ratings, and price formatters
```

---

## 💻 Running the Project Locally

Follow these quick commands to spin up the project on your machine:

### 1. Prerequisites
Ensure you have **Node.js** (v18+) and **NPM** installed.

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser to interact with the application.

### 4. Build for Production
To build and optimize the assets for production deployment:
```bash
npm run build
```
This generates optimized HTML, CSS, and JS chunks in the `/dist` directory.
