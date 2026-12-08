import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { CartItem, Product } from '../models/product';
import { leerStore, guardarStore } from './storage';
import { NotificacionesService } from './notificaciones.service';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly notificacion = inject(NotificacionesService);

  readonly items = signal<CartItem[]>(leerStore<CartItem[]>('nova-cart', []));
  readonly open = signal(false);
  readonly bump = signal(false);

  readonly count = computed(() => this.items().reduce((n, i) => n + i.qty, 0));
  readonly total = computed(() =>
    this.items().reduce((sum, i) => sum + i.product.price * i.qty, 0),
  );

  constructor() {
    effect(() => guardarStore('nova-cart', this.items()));
  }

  add(p: Product, qty = 1): void {
    this.items.update((items) => {
      const found = items.find((i) => i.product.id === p.id);
      if (found) {
        return items.map((i) =>
          i.product.id === p.id ? { ...i, qty: Math.min(i.qty + qty, p.stock || 99) } : i,
        );
      }
      return [...items, { product: p, qty }];
    });
    this.bump.set(true);
    setTimeout(() => this.bump.set(false), 500);
    this.notificacion.show(`“${p.title}” se agregó al carrito`);
  }

  changeQty(id: number, delta: number): void {
    this.items.update((items) =>
      items
        .map((i) =>
          i.product.id === id
            ? { ...i, qty: Math.min(i.qty + delta, i.product.stock || 99) }
            : i,
        )
        .filter((i) => i.qty > 0),
    );
  }

  remove(id: number): void {
    this.items.update((items) => items.filter((i) => i.product.id !== id));
  }

  checkout(): void {
    this.items.set([]);
    this.open.set(false);
    this.notificacion.show('Compra simulada: ¡gracias por probar NOVA Store!');
  }
}
