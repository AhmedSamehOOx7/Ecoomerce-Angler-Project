import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer id="contact" class="footer">

      <!-- Top Footer -->
      <div class="footer-top">
        <div class="container">
          <div class="row g-5">

            <!-- Brand Column -->
            <div class="col-lg-4 col-md-6">
              <div class="footer-brand mb-3">
                <i class="bi bi-bag-heart-fill brand-icon"></i>
                <span class="brand-name">ShopWave</span>
              </div>
              <p class="footer-desc">
                Your premier destination for curated fashion, electronics, and lifestyle products.
                Quality meets convenience in every purchase.
              </p>
              <!-- Social Icons -->
              <div class="social-icons mt-4">
                <a *ngFor="let s of socials" [href]="s.url" class="social-btn" [title]="s.name" target="_blank" rel="noopener">
                  <i [class]="'bi ' + s.icon"></i>
                </a>
              </div>
            </div>

            <!-- Quick Links -->
            <div class="col-lg-2 col-md-6 col-6">
              <h6 class="footer-heading">Quick Links</h6>
              <ul class="footer-links">
                <li *ngFor="let link of quickLinks">
                  <a [href]="link.url">{{ link.label }}</a>
                </li>
              </ul>
            </div>

            <!-- Categories -->
            <div class="col-lg-2 col-md-6 col-6">
              <h6 class="footer-heading">Categories</h6>
              <ul class="footer-links">
                <li *ngFor="let cat of categories">
                  <a href="#">{{ cat }}</a>
                </li>
              </ul>
            </div>

            <!-- Contact / Newsletter -->
            <div class="col-lg-4 col-md-6">
              <h6 class="footer-heading">Stay Updated</h6>
              <p class="footer-desc mb-3">
                Get the latest deals and new arrivals delivered to your inbox.
              </p>
              <div class="newsletter-form">
                <input type="email" placeholder="Enter your email address" class="newsletter-input" />
                <button class="newsletter-btn">
                  <i class="bi bi-send-fill"></i>
                </button>
              </div>

              <!-- Contact Info -->
              <div class="contact-info mt-4">
                <div class="contact-item" *ngFor="let c of contactInfo">
                  <i [class]="'bi ' + c.icon"></i>
                  <span>{{ c.text }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Footer -->
      <div class="footer-bottom">
        <div class="container">
          <div class="row align-items-center">
            <div class="col-md-6 text-center text-md-start">
              <p class="copyright">
                &copy; {{ currentYear }} <strong>ShopWave</strong>. All rights reserved. Made with
                <i class="bi bi-heart-fill text-danger mx-1"></i> for great shopping.
              </p>
            </div>
            <div class="col-md-6 text-center text-md-end mt-2 mt-md-0">
              <div class="footer-bottom-links">
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
                <a href="#">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #1a1a2e;
      color: rgba(255,255,255,0.75);
    }

    .footer-top {
      padding: 4rem 0 3rem;
      border-bottom: 1px solid rgba(255,255,255,0.08);
    }

    /* Brand */
    .footer-brand {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .brand-icon {
      font-size: 1.6rem;
      color: #e94560;
    }

    .brand-name {
      font-family: 'Playfair Display', serif;
      font-size: 1.6rem;
      font-weight: 700;
      color: white;
    }

    .footer-desc {
      font-size: 0.9rem;
      line-height: 1.8;
      color: rgba(255,255,255,0.6);
    }

    /* Social */
    .social-icons {
      display: flex;
      gap: 0.6rem;
    }

    .social-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: rgba(255,255,255,0.08);
      border: 1px solid rgba(255,255,255,0.12);
      display: flex;
      align-items: center;
      justify-content: center;
      color: rgba(255,255,255,0.7);
      font-size: 1rem;
      transition: all 0.2s ease;
    }

    .social-btn:hover {
      background: #e94560;
      border-color: #e94560;
      color: white;
      transform: translateY(-3px);
    }

    /* Links */
    .footer-heading {
      color: white;
      font-weight: 700;
      font-size: 0.95rem;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      margin-bottom: 1.2rem;
    }

    .footer-links {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .footer-links li {
      margin-bottom: 0.6rem;
    }

    .footer-links a {
      color: rgba(255,255,255,0.6);
      font-size: 0.9rem;
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
    }

    .footer-links a:hover {
      color: #e94560;
      padding-left: 4px;
    }

    /* Newsletter */
    .newsletter-form {
      display: flex;
      border-radius: 10px;
      overflow: hidden;
      border: 1px solid rgba(255,255,255,0.15);
    }

    .newsletter-input {
      flex: 1;
      background: rgba(255,255,255,0.07);
      border: none;
      color: white;
      padding: 12px 16px;
      font-size: 0.88rem;
      outline: none;
    }

    .newsletter-input::placeholder {
      color: rgba(255,255,255,0.35);
    }

    .newsletter-btn {
      background: #e94560;
      border: none;
      color: white;
      padding: 12px 18px;
      cursor: pointer;
      font-size: 1rem;
      transition: background 0.2s ease;
    }

    .newsletter-btn:hover {
      background: #ff6b6b;
    }

    /* Contact Info */
    .contact-item {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      font-size: 0.88rem;
      color: rgba(255,255,255,0.6);
      margin-bottom: 0.5rem;
    }

    .contact-item .bi {
      color: #e94560;
      font-size: 1rem;
      flex-shrink: 0;
    }

    /* Bottom Footer */
    .footer-bottom {
      padding: 1.5rem 0;
    }

    .copyright {
      color: rgba(255,255,255,0.45);
      font-size: 0.85rem;
      margin: 0;
    }

    .footer-bottom-links {
      display: flex;
      gap: 1.5rem;
      justify-content: flex-end;
    }

    .footer-bottom-links a {
      color: rgba(255,255,255,0.4);
      font-size: 0.82rem;
      transition: color 0.2s ease;
    }

    .footer-bottom-links a:hover {
      color: #e94560;
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  socials = [
    { name: 'Facebook', icon: 'bi-facebook', url: '#' },
    { name: 'Instagram', icon: 'bi-instagram', url: '#' },
    { name: 'Twitter', icon: 'bi-twitter-x', url: '#' },
    { name: 'Pinterest', icon: 'bi-pinterest', url: '#' },
    { name: 'YouTube', icon: 'bi-youtube', url: '#' }
  ];

  quickLinks = [
    { label: 'Home', url: '#' },
    { label: 'Products', url: '#products' },
    { label: 'About Us', url: '#' },
    { label: 'Contact', url: '#contact' },
    { label: 'Blog', url: '#' },
    { label: 'FAQ', url: '#' }
  ];

  categories = ['Fashion', 'Electronics', 'Footwear', 'Accessories', 'Home & Living', 'Sports'];

  contactInfo = [
    { icon: 'bi-geo-alt-fill', text: '123 Commerce Street, New York, NY 10001' },
    { icon: 'bi-telephone-fill', text: '+1 (555) 123-4567' },
    { icon: 'bi-envelope-fill', text: 'support@shopwave.com' },
    { icon: 'bi-clock-fill', text: 'Mon – Fri: 9AM – 6PM EST' }
  ];
}
