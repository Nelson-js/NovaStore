import { Injectable, OnDestroy, computed, effect, inject, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { Product } from '../../core/models/product';
import { FavoritesService } from '../../core/services/favorites.service';
import { ProductsApiService } from '../../core/services/products-api.service';
import { prettyCategory } from '../../core/utils/format';

/* Estado de la página de productos (búsqueda, categoría, orden, resultados).*/

@Injectable()
export class ProductsStore implements OnDestroy {
  private readonly api = inject(ProductsApiService);
  private readonly favs = inject(FavoritesService);

  readonly products = signal<Product[]>([]);
  readonly total = signal(0);
  readonly categories = signal<string[]>([]);
  readonly loading = signal(true);
  readonly loadingMore = signal(false);
  readonly error = signal(false);

  readonly query = signal('');
  readonly category = signal('');
  readonly sortId = signal('relevance');
  readonly onlyFavs = signal(false);

  readonly visible = computed(() => {
    const list = this.products();
    if (!this.onlyFavs()) return list;
    const ids = this.favs.ids();
    return list.filter((p) => ids.includes(p.id));
  });

  readonly count = computed(() => (this.onlyFavs() ? this.visible().length : this.total()));
  readonly hasMore = computed(() => !this.onlyFavs() && this.products().length < this.total());

  readonly title = computed(() => {
    const q = this.query().trim();
    if (q) return `Resultados para “${q}”`;
    if (this.category()) return prettyCategory(this.category());
    if (this.onlyFavs()) return 'Mis favoritos';
    return 'Catálogo';
  });

  private sub?: Subscription;
  private searchTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    this.api.categories().subscribe({
      next: (c) => this.categories.set(c),
      error: () => undefined,
    });

    // Si se quita el último favorito mientras se filtra por favoritos, se apaga el filtro.
    effect(() => {
      if (this.onlyFavs() && this.favs.count() === 0) this.onlyFavs.set(false);
    });

    this.load(true);
  }

  // --- Acciones ---
  search(value: string): void {
    this.query.set(value);
    if (value.trim()) this.category.set('');
    clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => this.load(true), 350);
  }

  clearSearch(): void {
    clearTimeout(this.searchTimer);
    this.query.set('');
    this.load(true);
  }

  selectCategory(slug: string): void {
    clearTimeout(this.searchTimer);
    this.category.set(slug);
    this.query.set('');
    this.load(true);
  }

  setSort(id: string): void {
    this.sortId.set(id);
    this.load(true);
  }

  toggleFavs(): void {
    this.onlyFavs.update((v) => !v);
  }

  resetFilters(): void {
    clearTimeout(this.searchTimer);
    this.query.set('');
    this.category.set('');
    this.sortId.set('relevance');
    this.onlyFavs.set(false);
    this.load(true);
  }

  loadMore(): void {
    this.load(false);
  }

  load(reset: boolean): void {
    this.sub?.unsubscribe(); 
    this.error.set(false);

    const skip = reset ? 0 : this.products().length;
    if (reset) {
      this.loading.set(true);
      this.loadingMore.set(false);
    } else {
      this.loadingMore.set(true);
    }

    this.sub = this.api
      .list({
        skip,
        query: this.query().trim(),
        category: this.category(),
        sortId: this.sortId(),
      })
      .subscribe({
        next: (res) => {
          this.total.set(res.total);
          this.products.set(reset ? res.products : [...this.products(), ...res.products]);
          this.loading.set(false);
          this.loadingMore.set(false);
        },
        error: () => {
          this.error.set(true);
          this.loading.set(false);
          this.loadingMore.set(false);
        },
      });
  }

  ngOnDestroy(): void {
    clearTimeout(this.searchTimer);
    this.sub?.unsubscribe();
  }
}
