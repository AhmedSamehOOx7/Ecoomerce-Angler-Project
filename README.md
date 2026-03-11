# ShopWave - Angular E-Commerce App

A modern, fully-featured e-commerce layout built with **Angular 17** (standalone components) and **Bootstrap 5**.

---

## 🛍️ Features

- **Navbar** – Sticky navigation with logo, nav links (Home, Products, Contact), search/wishlist/cart icons with badge counter
- **Slider** – Bootstrap Carousel with 3 rich slides featuring gradient backgrounds, animated text, and product imagery
- **Products** – 8 product cards in a responsive grid with category filter tabs, star ratings, discount badges, wishlist button, and "Add to Cart" with feedback animation
- **Footer** – Full-width footer with brand info, quick links, categories, newsletter signup, contact info, and social media icons

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- Angular CLI 17+

```bash
npm install -g @angular/cli
```

### Installation

```bash
# Clone or extract the project
cd ecommerce-app

# Install dependencies
npm install

# Start development server
ng serve

# Open in browser
# Navigate to http://localhost:4200
```

### Build for Production

```bash
ng build
```

Output will be in `dist/ecommerce-app/`.

---

## 📁 Project Structure

```
ecommerce-app/
├── src/
│   ├── app/
│   │   ├── navbar/
│   │   │   └── navbar.component.ts      ← Navigation bar
│   │   ├── slider/
│   │   │   └── slider.component.ts      ← Bootstrap Carousel (3 slides)
│   │   ├── products/
│   │   │   └── products.component.ts    ← Product grid (8 products)
│   │   ├── footer/
│   │   │   └── footer.component.ts      ← Footer with social icons
│   │   └── app.component.ts             ← Root component
│   ├── styles.css                       ← Global styles + CSS variables
│   ├── index.html
│   └── main.ts
├── angular.json
├── package.json
└── tsconfig.json
```

---

## 🧩 Components Overview

### Navbar Component (`app-navbar`)
- Sticky dark navigation bar
- Logo with icon and brand name
- Links: Home, Products, Contact
- Right side: Search, Wishlist, Cart with item badge
- Fully responsive with Bootstrap collapsible menu

### Slider Component (`app-slider`)
- Bootstrap Carousel with fade transition and auto-play
- 3 slides with different color themes (dark navy, teal, purple)
- Each slide: animated badge, title, subtitle, description, CTA buttons
- Circular product image with decorative rings
- Custom prev/next arrow buttons + dot indicators

### Products Component (`app-products`)
- Category filter tabs: All, Fashion, Electronics, Footwear, Accessories
- Responsive grid: 4 columns (desktop), 2 (tablet), 1 (mobile)
- Each product card:
  - Product image with hover zoom + Quick View overlay
  - Colored badge (Sale, New, Hot, Best Seller)
  - Wishlist heart button
  - Category label, product name, star rating, review count
  - Current price, strikethrough original price, discount %
  - "Add to Cart" button with ✓ confirmation animation

### Footer Component (`app-footer`)
- 4-column layout: Brand/social, Quick Links, Categories, Newsletter
- Social media icons: Facebook, Instagram, Twitter/X, Pinterest, YouTube
- Newsletter email signup form
- Contact details (address, phone, email, hours)
- Bottom bar with copyright and legal links

---

## 🎨 Design System

| Element     | Value                       |
|-------------|---------------------------- |
| Primary     | `#1a1a2e` (Dark Navy)       |
| Accent      | `#e94560` (Coral Red)       |
| Gold        | `#f0a500`                   |
| Background  | `#f8f6f3` (Warm Off-white)  |
| Heading Font| Playfair Display (serif)    |
| Body Font   | DM Sans (sans-serif)        |

---

## 📦 Dependencies

| Package           | Version  | Purpose                        |
|-------------------|----------|--------------------------------|
| @angular/core     | ^17.0.0  | Angular framework              |
| bootstrap         | ^5.3.2   | CSS framework + components     |
| bootstrap-icons   | ^1.11.3  | Icon library                   |
| zone.js           | ~0.14.2  | Angular change detection       |

---

## 📱 Responsive Breakpoints

| Screen      | Layout                           |
|-------------|----------------------------------|
| `< 576px`   | Single column, collapsed nav     |
| `576–991px` | 2-column product grid            |
| `≥ 992px`   | 4-column grid, full navbar       |

---

## ✅ Requirements Checklist

- [x] Angular project with proper structure
- [x] Navbar Component with logo + 3 nav links
- [x] Slider Component with 3+ Bootstrap Carousel slides
- [x] Products Component with 4+ product cards (image, name, price, Add to Cart)
- [x] Footer Component with copyright + social icons
- [x] Bootstrap 5 used throughout
- [x] App layout order: Navbar → Slider → Products → Footer

---

*Built with Angular 17 Standalone Components Architecture*
