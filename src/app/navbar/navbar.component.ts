import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="navbar navbar-expand-lg sticky-top">
      <div class="container">
        <!-- Logo / Brand -->
        <a class="navbar-brand" href="#">
          <span class="brand-icon">
            <i class="bi bi-bag-heart-fill"></i>
          </span>
          <span class="brand-name">ShopWave</span>
        </a>

        <!-- Mobile Toggle -->
        <button class="navbar-toggler" type="button"
          data-bs-toggle="collapse" data-bs-target="#navbarNav"
          aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Nav Links -->
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav mx-auto">
            <li class="nav-item">
              <a class="nav-link active" href="#"><i class="bi bi-house-door me-1"></i>Home</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#products"><i class="bi bi-grid me-1"></i>Products</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#contact"><i class="bi bi-envelope me-1"></i>Contact</a>
            </li>
          </ul>

          <!-- Right side icons -->
          <div class="navbar-actions d-flex align-items-center gap-3">
            <a href="#" class="action-icon" title="Search">
              <i class="bi bi-search"></i>
            </a>
            <a href="#" class="action-icon" title="Wishlist">
              <i class="bi bi-heart"></i>
            </a>
            <a href="#" class="action-icon cart-icon" title="Cart">
              <i class="bi bi-bag"></i>
              <span class="cart-badge">3</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: #1a1a2e;
      padding: 1rem 0;
      box-shadow: 0 2px 30px rgba(0,0,0,0.3);
    }

    .brand-icon {
      font-size: 1.6rem;
      color: #e94560;
      margin-right: 0.4rem;
    }

    .brand-name {
      font-family: 'Playfair Display', serif;
      font-size: 1.6rem;
      font-weight: 700;
      color: #ffffff;
      letter-spacing: 1px;
    }

    .navbar-nav {
      gap: 0.5rem;
    }

    .nav-link {
      color: rgba(255,255,255,0.8) !important;
      font-size: 0.95rem;
      font-weight: 500;
      padding: 0.5rem 1rem !important;
      border-radius: 6px;
      transition: all 0.2s ease;
      letter-spacing: 0.3px;
    }

    .nav-link:hover, .nav-link.active {
      color: #ffffff !important;
      background: rgba(233, 69, 96, 0.2);
    }

    .nav-link.active {
      color: #e94560 !important;
      background: rgba(233, 69, 96, 0.15);
    }

    .navbar-toggler {
      border-color: rgba(255,255,255,0.3);
    }

    .navbar-toggler-icon {
      filter: invert(1);
    }

    .action-icon {
      color: rgba(255,255,255,0.8);
      font-size: 1.2rem;
      transition: all 0.2s ease;
      position: relative;
    }

    .action-icon:hover {
      color: #e94560;
      transform: scale(1.1);
    }

    .cart-icon {
      position: relative;
    }

    .cart-badge {
      position: absolute;
      top: -8px;
      right: -8px;
      background: #e94560;
      color: white;
      font-size: 0.65rem;
      font-weight: 700;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  `]
})
export class NavbarComponent {}
