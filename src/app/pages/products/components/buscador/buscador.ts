import { Component, inject } from '@angular/core';
import { ProductsStore } from '../../products.store';

@Component({
  selector: 'app-buscador',
  templateUrl: './buscador.html',
  styleUrl: './buscador.css',
})
export class Buscador {
  readonly store = inject(ProductsStore);
}
