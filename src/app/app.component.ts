import { Component } from '@angular/core';
import { NavbarComponent } from './navbar/navbar.component';
import { SliderComponent } from './slider/slider.component';
import { ProductsComponent } from './products/products.component';
import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, SliderComponent, ProductsComponent, FooterComponent],
  template: `
    <app-navbar></app-navbar>
    <app-slider></app-slider>
    <app-products></app-products>
    <app-footer></app-footer>
  `
})
export class AppComponent {
  title = 'ecommerce-app';
}
