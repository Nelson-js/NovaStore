import { Component, ElementRef, inject } from '@angular/core';
import { ProductCard } from '../../../../shared/components/product-card/product-card';
import { ProductsStore } from '../../products.store';

/** Título de resultados + rejilla de productos + estados (carga, error, vacío). */
@Component({
  selector: 'app-products-list',
  imports: [ProductCard],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class ProductsList {
  readonly store = inject(ProductsStore);
  readonly skeletons = Array.from({ length: 8 }, (_, i) => i);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  goToPage(page: number): void {
    this.store.goToPage(page);
    this.host.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}