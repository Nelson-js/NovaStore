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
  readonly error = signal(false);

  readonly query = signal('');
  readonly category = signal('');
  readonly sortId = signal('relevance');
  readonly onlyFavs = signal(false);

  readonly page = signal(1);
  private readonly pageSize = signal(0);

  readonly visible = computed(() => {
    const list = this.products();
    if (!this.onlyFavs()) return list;
    const ids = this.favs.ids();
    return list.filter((p) => ids.includes(p.id));
  });

  readonly count = computed(() => (this.onlyFavs() ? this.visible().length : this.total()));

  readonly totalPages = computed(() =>
    this.pageSize() ? Math.ceil(this.total() / this.pageSize()) : 1,
  );

  readonly pages = computed<(number | null)[]>(() => {
    const last = this.totalPages();
    const current = this.page();
    if (last <= 7) return Array.from({ length: last }, (_, i) => i + 1);
    const start = Math.max(2, Math.min(current - 1, last - 4));
    const end = Math.min(last - 1, Math.max(current + 1, 5));
    const middle = Array.from({ length: end - start + 1 }, (_, i) => start + i);
    return [1, start > 2 ? null : [], middle, end < last - 1 ? null : [], last].flat();
  });

  readonly title = computed(() => {
    const q = this.query().trim();
    if (q) return `Resultados para “${q}”`;
    if (this.category()) return prettyCategory(this.category());
    if (this.onlyFavs()) return 'Mis favoritos';
    return 'Catálogo';
  });

  private sub?: Subscription;
  private searchPending = false;
  private searchTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    this.api.categories().subscribe({
      next: (c) => this.categories.set(c),
      error: () => undefined,
    });

    effect(() => {
      if (this.onlyFavs() && this.favs.count() === 0) this.onlyFavs.set(false);
    });

    this.load();
  }

  search(value: string): void {
    this.query.set(value);
    if (value.trim()) this.category.set('');
    clearTimeout(this.searchTimer);
    this.searchPending = true;
    this.searchTimer = setTimeout(() => this.load(), 350);
  }

  clearSearch(): void {
    clearTimeout(this.searchTimer);
    this.query.set('');
    this.load();
  }

  selectCategory(slug: string): void {
    clearTimeout(this.searchTimer);
    this.category.set(slug);
    this.query.set('');
    this.load();
  }

  setSort(id: string): void {
    this.sortId.set(id);
    this.load();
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
    this.load();
  }

  goToPage(page: number): void {
    if (this.searchPending || page < 1 || page > this.totalPages() || page === this.page()) return;
    this.load(page);
  }

  load(page = 1): void {
    this.sub?.unsubscribe();
    this.searchPending = false;
    this.error.set(false);
    this.loading.set(true);
    this.page.set(page);

    this.sub = this.api
      .list({
        skip: (page - 1) * this.pageSize(),
        query: this.query().trim(),
        category: this.category(),
        sortId: this.sortId(),
      })
      .subscribe({
        next: (res) => {
          if (page === 1) this.pageSize.set(res.products.length);
          this.total.set(res.total);
          this.products.set(res.products);
          this.loading.set(false);
        },
        error: () => {
          this.error.set(true);
          this.loading.set(false);
        },
      });
  }

  ngOnDestroy(): void {
    clearTimeout(this.searchTimer);
    this.sub?.unsubscribe();
  }
}
