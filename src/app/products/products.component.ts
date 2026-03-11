import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  badge?: string;
  badgeColor?: string;
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="products" class="products-section py-5">
      <div class="container">

        <!-- Section Header -->
        <div class="section-header text-center mb-5">
          <span class="section-tag">Our Collection</span>
          <h2 class="section-title">Featured Products</h2>
          <p class="section-desc">
            Handpicked selections for the discerning shopper. Quality meets style in every item.
          </p>
          <div class="title-divider"></div>
        </div>

        <!-- Filter Tabs -->
        <div class="filter-tabs d-flex justify-content-center mb-5 flex-wrap gap-2">
          <button
            *ngFor="let tab of filterTabs"
            class="filter-btn"
            [class.active]="activeTab === tab"
            (click)="setActiveTab(tab)">
            {{ tab }}
          </button>
        </div>

        <!-- Products Grid -->
        <div class="row g-4">
          <div *ngFor="let product of filteredProducts"
            class="col-sm-6 col-lg-3">
            <div class="product-card" (mouseenter)="hoveredProduct = product.id" (mouseleave)="hoveredProduct = null">

              <!-- Image -->
              <div class="product-image-wrapper">
                <img [src]="product.image" [alt]="product.name" class="product-img" />

                <!-- Badge -->
                <span *ngIf="product.badge" class="product-badge" [style.background]="product.badgeColor">
                  {{ product.badge }}
                </span>

                <!-- Wishlist button -->
                <button class="wishlist-btn" title="Add to Wishlist">
                  <i class="bi bi-heart"></i>
                </button>

                <!-- Quick View Overlay -->
                <div class="quick-view-overlay" [class.visible]="hoveredProduct === product.id">
                  <button class="btn btn-quick-view">
                    <i class="bi bi-eye me-2"></i>Quick View
                  </button>
                </div>
              </div>

              <!-- Card Body -->
              <div class="product-body">
                <span class="product-category">{{ product.category }}</span>
                <h5 class="product-name">{{ product.name }}</h5>

                <!-- Rating -->
                <div class="product-rating mb-2">
                  <span class="stars">
                    <i *ngFor="let star of getStars(product.rating)" class="bi bi-star-fill"></i>
                  </span>
                  <span class="review-count">({{ product.reviews }})</span>
                </div>

                <!-- Price -->
                <div class="product-price-row">
                  <div class="prices">
                    <span class="price-current">\${{ product.price.toFixed(2) }}</span>
                    <span class="price-original" *ngIf="product.originalPrice > product.price">
                      \${{ product.originalPrice.toFixed(2) }}
                    </span>
                  </div>
                  <span class="discount-pct" *ngIf="product.originalPrice > product.price">
                    -{{ getDiscount(product) }}%
                  </span>
                </div>

                <!-- Add to Cart -->
                <button
                  class="btn btn-add-cart w-100 mt-3"
                  [class.added]="addedToCart.has(product.id)"
                  (click)="addToCart(product)">
                  <i class="bi me-2" [class.bi-bag-plus]="!addedToCart.has(product.id)" [class.bi-bag-check-fill]="addedToCart.has(product.id)"></i>
                  {{ addedToCart.has(product.id) ? 'Added!' : 'Add to Cart' }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Load More -->
        <div class="text-center mt-5">
          <button class="btn btn-load-more">
            View All Products <i class="bi bi-arrow-right ms-2"></i>
          </button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .products-section {
      background: #f8f6f3;
    }

    /* Section Header */
    .section-tag {
      display: inline-block;
      font-size: 0.8rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 3px;
      color: #e94560;
      margin-bottom: 0.8rem;
    }

    .section-title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(1.8rem, 3vw, 2.6rem);
      font-weight: 700;
      color: #1a1a2e;
      margin-bottom: 1rem;
    }

    .section-desc {
      color: #6c757d;
      max-width: 500px;
      margin: 0 auto 1.5rem;
      line-height: 1.7;
    }

    .title-divider {
      width: 60px;
      height: 4px;
      background: linear-gradient(90deg, #e94560, #f0a500);
      border-radius: 2px;
      margin: 0 auto;
    }

    /* Filter Tabs */
    .filter-btn {
      border: 2px solid #e0dbd5;
      background: transparent;
      color: #6c757d;
      padding: 8px 22px;
      border-radius: 50px;
      font-size: 0.9rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .filter-btn:hover, .filter-btn.active {
      background: #1a1a2e;
      border-color: #1a1a2e;
      color: white;
    }

    /* Product Card */
    .product-card {
      background: white;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 2px 20px rgba(0,0,0,0.06);
      transition: all 0.3s ease;
      height: 100%;
    }

    .product-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 50px rgba(0,0,0,0.12);
    }

    /* Image */
    .product-image-wrapper {
      position: relative;
      height: 220px;
      overflow: hidden;
      background: #f0eee9;
    }

    .product-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }

    .product-card:hover .product-img {
      transform: scale(1.08);
    }

    .product-badge {
      position: absolute;
      top: 12px;
      left: 12px;
      color: white;
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      padding: 4px 10px;
      border-radius: 50px;
    }

    .wishlist-btn {
      position: absolute;
      top: 12px;
      right: 12px;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: none;
      background: rgba(255,255,255,0.9);
      color: #6c757d;
      font-size: 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s ease;
      backdrop-filter: blur(5px);
    }

    .wishlist-btn:hover {
      background: #e94560;
      color: white;
      transform: scale(1.1);
    }

    .quick-view-overlay {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      background: linear-gradient(transparent, rgba(26,26,46,0.85));
      display: flex;
      align-items: flex-end;
      justify-content: center;
      padding: 1rem;
      opacity: 0;
      transform: translateY(10px);
      transition: all 0.3s ease;
    }

    .quick-view-overlay.visible {
      opacity: 1;
      transform: translateY(0);
    }

    .btn-quick-view {
      background: rgba(255,255,255,0.95);
      color: #1a1a2e;
      font-size: 0.85rem;
      font-weight: 600;
      padding: 8px 20px;
      border-radius: 50px;
      border: none;
      cursor: pointer;
      width: 100%;
    }

    /* Card Body */
    .product-body {
      padding: 1.2rem;
    }

    .product-category {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      color: #e94560;
      font-weight: 600;
    }

    .product-name {
      font-family: 'Playfair Display', serif;
      font-size: 1.05rem;
      font-weight: 600;
      color: #1a1a2e;
      margin: 0.4rem 0 0.6rem;
      line-height: 1.3;
    }

    /* Rating */
    .stars .bi {
      color: #f0a500;
      font-size: 0.8rem;
    }

    .review-count {
      font-size: 0.8rem;
      color: #9e9e9e;
      margin-left: 4px;
    }

    /* Price */
    .product-price-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .price-current {
      font-size: 1.2rem;
      font-weight: 700;
      color: #1a1a2e;
    }

    .price-original {
      font-size: 0.85rem;
      text-decoration: line-through;
      color: #aaa;
      margin-left: 6px;
    }

    .discount-pct {
      font-size: 0.75rem;
      font-weight: 700;
      color: white;
      background: #27ae60;
      padding: 3px 8px;
      border-radius: 50px;
    }

    /* Add to Cart */
    .btn-add-cart {
      background: #1a1a2e;
      color: white;
      font-weight: 600;
      font-size: 0.9rem;
      padding: 10px;
      border-radius: 10px;
      border: none;
      transition: all 0.3s ease;
    }

    .btn-add-cart:hover {
      background: #e94560;
      transform: translateY(-2px);
      color: white;
    }

    .btn-add-cart.added {
      background: #27ae60;
      color: white;
    }

    /* Load More */
    .btn-load-more {
      border: 2px solid #1a1a2e;
      background: transparent;
      color: #1a1a2e;
      font-weight: 600;
      padding: 12px 36px;
      border-radius: 50px;
      font-size: 0.95rem;
      transition: all 0.3s ease;
    }

    .btn-load-more:hover {
      background: #1a1a2e;
      color: white;
      transform: translateY(-2px);
    }
  `]
})
export class ProductsComponent {
  hoveredProduct: number | null = null;
  addedToCart = new Set<number>();
  activeTab = 'All';

  filterTabs = ['All', 'Fashion', 'Electronics', 'Footwear', 'Accessories'];

  products: Product[] = [
    {
      id: 1,
      name: 'Premium Leather Jacket',
      price: 129.99,
      originalPrice: 199.99,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80',
      category: 'Fashion',
      rating: 5,
      reviews: 128,
      badge: 'Sale',
      badgeColor: '#e94560'
    },
    {
      id: 2,
      name: 'Wireless Pro Headphones',
      price: 89.99,
      originalPrice: 89.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80',
      category: 'Electronics',
      rating: 4,
      reviews: 94,
      badge: 'New',
      badgeColor: '#00b4d8'
    },
    {
      id: 3,
      name: 'Classic White Sneakers',
      price: 74.99,
      originalPrice: 99.99,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80',
      category: 'Footwear',
      rating: 5,
      reviews: 213,
      badge: 'Hot',
      badgeColor: '#f0a500'
    },
    {
      id: 4,
      name: 'Smart Watch Series X',
      price: 249.99,
      originalPrice: 329.99,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80',
      category: 'Electronics',
      rating: 5,
      reviews: 176,
      badge: 'Sale',
      badgeColor: '#e94560'
    },
    {
      id: 5,
      name: 'Floral Summer Dress',
      price: 54.99,
      originalPrice: 54.99,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80',
      category: 'Fashion',
      rating: 4,
      reviews: 67,
    },
    {
      id: 6,
      name: 'Minimalist Wallet',
      price: 34.99,
      originalPrice: 49.99,
      image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80',
      category: 'Accessories',
      rating: 4,
      reviews: 89,
      badge: 'Sale',
      badgeColor: '#e94560'
    },
    {
      id: 7,
      name: 'Running Shoes Pro',
      price: 119.99,
      originalPrice: 149.99,
      image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&q=80',
      category: 'Footwear',
      rating: 5,
      reviews: 302,
      badge: 'Best Seller',
      badgeColor: '#6c3483'
    },
    {
      id: 8,
      name: 'Polarized Sunglasses',
      price: 49.99,
      originalPrice: 49.99,
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80',
      category: 'Accessories',
      rating: 4,
      reviews: 55,
      badge: 'New',
      badgeColor: '#00b4d8'
    }
  ];

  get filteredProducts(): Product[] {
    if (this.activeTab === 'All') return this.products;
    return this.products.filter(p => p.category === this.activeTab);
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  getStars(rating: number): number[] {
    return Array(rating).fill(0);
  }

  getDiscount(product: Product): number {
    return Math.round((1 - product.price / product.originalPrice) * 100);
  }

  addToCart(product: Product): void {
    this.addedToCart.add(product.id);
    setTimeout(() => this.addedToCart.delete(product.id), 2000);
  }
}
