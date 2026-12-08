import { Component, inject } from '@angular/core';
import { Buscador } from './components/buscador/buscador';
import { Navproductos } from './components/navproductos/navproductos';
import { ProductsList } from './components/products/products';
import { Slide, SlideAction } from './components/slide/slide';
import { ProductsStore } from './products.store';

@Component({
  selector: 'app-products',
  imports: [Slide, Buscador, Navproductos, ProductsList],
  providers: [ProductsStore],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  private readonly store = inject(ProductsStore);

  onSlide(action: SlideAction, catalog: HTMLElement): void {
    if (action === 'deals') this.store.setSort('discount');
    if (action === 'top') this.store.setSort('rating');
    catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
