import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../../../core/models/product';
import { ProductsApiService } from '../../../../core/services/products-api.service';
import { ProductCard } from '../../../../shared/components/product-card/product-card';

/** Los productos mejor valorados, tomados de la API. */
@Component({
  selector: 'app-destacados',
  imports: [RouterLink, ProductCard],
  templateUrl: './destacados.html',
  styleUrl: './destacados.css',
})
export class Destacados {
  private readonly api = inject(ProductsApiService);

  readonly products = signal<Product[]>([]);
  readonly loading = signal(true);
  readonly error = signal(false);
  readonly skeletons = [0, 1, 2, 3];

  constructor() {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set(false);
    this.api.topRated(4).subscribe({
      next: (res) => {
        this.products.set(res.products);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }
}
