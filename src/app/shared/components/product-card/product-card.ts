import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { Product } from '../../../core/models/product';
import { CartService } from '../../../core/services/carrito.service';
import { FavoritesService } from '../../../core/services/favorites.service';
import { ProductDetailService } from '../../../core/services/product-detail.service';
import {
  markLoaded,
  originalPrice,
  prettyCategory,
  starsWidth,
} from '../../../core/utils/format';

/** Tarjeta de producto. Sin `product` se dibuja como skeleton (carga). */
@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe, DecimalPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  readonly product = input<Product | null>(null);
  /** Posición dentro de la página, para escalonar la animación de entrada. */
  readonly index = input(0);

  readonly favs = inject(FavoritesService);
  readonly detail = inject(ProductDetailService);
  private readonly cart = inject(CartService);

  readonly pretty = prettyCategory;
  readonly stars = starsWidth;
  readonly original = originalPrice;
  readonly loaded = markLoaded;

  toggleFav(p: Product, ev: Event): void {
    ev.stopPropagation();
    this.favs.toggle(p);
  }

  add(p: Product, ev: Event): void {
    ev.stopPropagation();
    this.cart.add(p);
  }
}
