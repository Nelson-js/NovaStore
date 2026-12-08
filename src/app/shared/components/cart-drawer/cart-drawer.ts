import { CurrencyPipe } from '@angular/common';
import { Component, HostListener, inject } from '@angular/core';
import { CartService } from '../../../core/services/carrito.service';

@Component({
  selector: 'app-cart-drawer',
  imports: [CurrencyPipe],
  templateUrl: './cart-drawer.html',
  styleUrl: './cart-drawer.css',
})
export class CartDrawer {
  readonly cart = inject(CartService);

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.cart.open()) this.cart.open.set(false);
  }
}
