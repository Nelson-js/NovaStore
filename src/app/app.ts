import { Component, HostListener, effect, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CartService } from './core/services/carrito.service';
import { ProductDetailService } from './core/services/product-detail.service';
import { TemaService } from './core/services/tema.service';
import { NotificacionesService } from './core/services/notificaciones.service';
import { CartDrawer } from './shared/components/cart-drawer/cart-drawer';
import { Footer } from './shared/components/footer/footer';
import { Header } from './shared/components/header/header';
import { ProductDetail } from './shared/components/product-detail/product-detail';

/** Shell: header + página (router) + footer, y las capas globales (detalle, carrito, aviso). */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, ProductDetail, CartDrawer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly detail = inject(ProductDetailService);
  private readonly cart = inject(CartService);
  readonly notificaciones = inject(NotificacionesService);
  readonly showTop = signal(false);

  constructor() {
    inject(TemaService); // aplica el tema guardado desde el arranque
    effect(() =>
      document.body.classList.toggle('no-scroll', !!this.detail.selected() || this.cart.open()),
    );
  }

  scrollTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.showTop.set(window.scrollY > 600);
  }
}
