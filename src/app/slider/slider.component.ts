import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Slide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  cta: string;
  bgGradient: string;
  accentColor: string;
  imageUrl: string;
  badge: string;
}

@Component({
  selector: 'app-slider',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="slider-section">
      <div id="mainCarousel" class="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="4500">

        <!-- Indicators -->
        <div class="carousel-indicators">
          <button *ngFor="let slide of slides; let i = index"
            type="button"
            data-bs-target="#mainCarousel"
            [attr.data-bs-slide-to]="i"
            [class.active]="i === 0"
            [attr.aria-current]="i === 0 ? 'true' : null"
            [attr.aria-label]="'Slide ' + (i + 1)">
          </button>
        </div>

        <!-- Slides -->
        <div class="carousel-inner">
          <div *ngFor="let slide of slides; let i = index"
            class="carousel-item"
            [class.active]="i === 0">

            <div class="slide-bg" [style.background]="slide.bgGradient">
              <!-- Decorative elements -->
              <div class="slide-decoration">
                <div class="deco-circle deco-circle-1" [style.border-color]="slide.accentColor + '40'"></div>
                <div class="deco-circle deco-circle-2" [style.border-color]="slide.accentColor + '25'"></div>
                <div class="deco-dots"></div>
              </div>

              <div class="container h-100">
                <div class="row h-100 align-items-center">
                  <!-- Text Content -->
                  <div class="col-lg-6 slide-content">
                    <span class="slide-badge" [style.background]="slide.accentColor">
                      {{ slide.badge }}
                    </span>
                    <h1 class="slide-title">{{ slide.title }}</h1>
                    <p class="slide-subtitle">{{ slide.subtitle }}</p>
                    <p class="slide-desc">{{ slide.description }}</p>
                    <div class="slide-actions">
                      <a href="#products" class="btn btn-shop" [style.background]="slide.accentColor">
                        {{ slide.cta }} <i class="bi bi-arrow-right ms-2"></i>
                      </a>
                      <a href="#" class="btn btn-outline-light ms-3">
                        Learn More
                      </a>
                    </div>
                  </div>

                  <!-- Image -->
                  <div class="col-lg-6 d-none d-lg-flex justify-content-center slide-image-col">
                    <div class="slide-image-wrapper" [style.border-color]="slide.accentColor + '60'">
                      <img [src]="slide.imageUrl" [alt]="slide.title" class="slide-image" />
                      <div class="image-glow" [style.background]="slide.accentColor + '30'"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Controls -->
        <button class="carousel-control-prev" type="button" data-bs-target="#mainCarousel" data-bs-slide="prev">
          <div class="carousel-btn">
            <i class="bi bi-chevron-left"></i>
          </div>
          <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#mainCarousel" data-bs-slide="next">
          <div class="carousel-btn">
            <i class="bi bi-chevron-right"></i>
          </div>
          <span class="visually-hidden">Next</span>
        </button>
      </div>
    </section>
  `,
  styles: [`
    .slider-section {
      overflow: hidden;
    }

    .slide-bg {
      height: 520px;
      position: relative;
      overflow: hidden;
    }

    /* Decorative circles */
    .slide-decoration {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }

    .deco-circle {
      position: absolute;
      border-radius: 50%;
      border: 2px solid;
    }

    .deco-circle-1 {
      width: 400px;
      height: 400px;
      top: -100px;
      right: -100px;
    }

    .deco-circle-2 {
      width: 600px;
      height: 600px;
      bottom: -200px;
      right: -200px;
    }

    /* Slide Content */
    .slide-content {
      z-index: 2;
      animation: slideInLeft 0.8s ease forwards;
    }

    @keyframes slideInLeft {
      from { opacity: 0; transform: translateX(-40px); }
      to   { opacity: 1; transform: translateX(0); }
    }

    .slide-badge {
      display: inline-block;
      color: white;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 2px;
      padding: 6px 16px;
      border-radius: 50px;
      margin-bottom: 1.2rem;
    }

    .slide-title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(2rem, 4vw, 3.2rem);
      font-weight: 700;
      color: #ffffff;
      line-height: 1.15;
      margin-bottom: 0.8rem;
    }

    .slide-subtitle {
      font-size: 1.3rem;
      font-weight: 600;
      color: rgba(255,255,255,0.9);
      margin-bottom: 0.6rem;
    }

    .slide-desc {
      color: rgba(255,255,255,0.7);
      font-size: 1rem;
      line-height: 1.7;
      margin-bottom: 2rem;
      max-width: 440px;
    }

    .btn-shop {
      color: white;
      font-weight: 600;
      padding: 12px 28px;
      border-radius: 50px;
      font-size: 0.95rem;
      transition: all 0.3s ease;
      box-shadow: 0 8px 25px rgba(0,0,0,0.2);
    }

    .btn-shop:hover {
      transform: translateY(-3px);
      box-shadow: 0 14px 35px rgba(0,0,0,0.3);
      color: white;
      filter: brightness(1.1);
    }

    /* Image */
    .slide-image-col {
      z-index: 2;
      animation: slideInRight 0.8s ease forwards;
    }

    @keyframes slideInRight {
      from { opacity: 0; transform: translateX(40px); }
      to   { opacity: 1; transform: translateX(0); }
    }

    .slide-image-wrapper {
      position: relative;
      width: 350px;
      height: 350px;
      border-radius: 50%;
      border: 3px solid;
      overflow: hidden;
      box-shadow: 0 30px 80px rgba(0,0,0,0.4);
    }

    .slide-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .image-glow {
      position: absolute;
      inset: 0;
      border-radius: 50%;
    }

    /* Carousel Controls */
    .carousel-btn {
      width: 48px;
      height: 48px;
      background: rgba(255,255,255,0.15);
      backdrop-filter: blur(10px);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 1.2rem;
      transition: all 0.2s ease;
      border: 1px solid rgba(255,255,255,0.2);
    }

    .carousel-btn:hover {
      background: rgba(255,255,255,0.3);
      transform: scale(1.1);
    }

    .carousel-control-prev,
    .carousel-control-next {
      width: 70px;
      opacity: 1;
    }

    .carousel-indicators button {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      border: none;
      opacity: 0.4;
      transition: all 0.3s ease;
    }

    .carousel-indicators button.active {
      width: 30px;
      border-radius: 5px;
      opacity: 1;
    }
  `]
})
export class SliderComponent {
  slides: Slide[] = [
    {
      id: 1,
      title: 'Summer Collection 2025',
      subtitle: 'Up to 50% OFF',
      description: 'Discover our curated selection of summer essentials. Fresh styles, vibrant colors, and unbeatable quality for the season.',
      cta: 'Shop Now',
      badge: 'New Arrivals',
      bgGradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
      accentColor: '#e94560',
      imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80'
    },
    {
      id: 2,
      title: 'Premium Electronics',
      subtitle: 'Latest Tech Deals',
      description: 'Stay ahead with cutting-edge gadgets and electronics. From smartphones to smart home devices — all in one place.',
      cta: 'Explore Tech',
      badge: 'Best Sellers',
      bgGradient: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
      accentColor: '#00b4d8',
      imageUrl: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80'
    },
    {
      id: 3,
      title: 'Luxury Fashion Picks',
      subtitle: 'Designer Brands',
      description: 'Elevate your wardrobe with premium fashion pieces. Exclusive brands, timeless designs, and luxury you deserve.',
      cta: 'View Luxury',
      badge: 'Limited Edition',
      bgGradient: 'linear-gradient(135deg, #2d1b69 0%, #4a1942 50%, #6b2d3e 100%)',
      accentColor: '#f0a500',
      imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80'
    }
  ];
}
