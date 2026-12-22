
import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import { Component, HostListener, inject } from '@angular/core';

import { Product } from '../../../core/models/product';
import { CartService } from '../../../core/services/carrito.service';
import { FavoritesService } from '../../../core/services/favorites.service';
import { ProductDetailService } from '../../../core/services/product-detail.service';

import {
  markLoaded,
  originalPrice,
  prettyCategory,
  starsWidth,
  stockLabel,
} from '../../../core/utils/format';

@Component({
  selector: 'app-product-detail',
  imports: [CurrencyPipe, DatePipe, DecimalPipe],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail {
  readonly detail = inject(ProductDetailService);
  readonly favs = inject(FavoritesService);

  private readonly cart = inject(CartService);

  readonly pretty = prettyCategory;
  readonly stars = starsWidth;
  readonly original = originalPrice;
  readonly stock = stockLabel;
  readonly loaded = markLoaded;

  addToCart(p: Product): void {
    if (p.stock <= 0) return;

    const quantity = this.detail.qty();

    if (quantity > p.stock || quantity < 1) return;

    this.cart.add(p, quantity);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.detail.selected()) {
      this.detail.close();
    }
  }
}
