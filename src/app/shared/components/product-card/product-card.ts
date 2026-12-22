import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, inject, input, signal } from '@angular/core';
import { Product } from '../../../core/models/product';
import { CartService } from '../../../core/services/carrito.service';
import { FavoritesService } from '../../../core/services/favorites.service';
import { ProductDetailService } from '../../../core/services/product-detail.service';
import { markLoaded, originalPrice, prettyCategory, starsWidth } from '../../../core/utils/format';

@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe, DecimalPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  readonly product = input<Product | null>(null);
  readonly index = input(0);
  /** Confirmación breve tras agregar al carrito. */
  readonly added = signal(false);

  readonly favs = inject(FavoritesService);
  readonly detail = inject(ProductDetailService);
  private readonly cart = inject(CartService);
  private timer?: ReturnType<typeof setTimeout>;

  readonly pretty = prettyCategory;
  readonly stars = starsWidth;
  readonly original = originalPrice;
  readonly loaded = markLoaded;

  add(p: Product): void {
    this.cart.add(p);
    this.added.set(true);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.added.set(false), 1500);
  }
}