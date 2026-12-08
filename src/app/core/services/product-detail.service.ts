import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product';

/** Modal de detalle */
@Injectable({ providedIn: 'root' })
export class ProductDetailService {
  readonly selected = signal<Product | null>(null);
  readonly imgIdx = signal(0);
  readonly qty = signal(1);

  open(p: Product): void {
    this.selected.set(p);
    this.imgIdx.set(0);
    this.qty.set(1);
  }

  close(): void {
    this.selected.set(null);
  }

  stepQty(delta: number, max: number): void {
    this.qty.update((q) => Math.min(Math.max(1, q + delta), Math.max(1, max)));
  }
}
