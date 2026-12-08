import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ProductsResponse } from '../models/product';
import { SORTS } from '../models/sort-option';

const API = 'https://dummyjson.com';
export const PAGE_SIZE = 12;

export interface ListQuery {
  skip: number;
  query: string;
  category: string;
  sortId: string;
  limit?: number;
}

@Injectable({ providedIn: 'root' })
export class ProductsApiService {
  private readonly http = inject(HttpClient);

  list(q: ListQuery): Observable<ProductsResponse> {
    const sort = SORTS.find((s) => s.id === q.sortId) ?? SORTS[0];
    const params = new URLSearchParams({
      limit: String(q.limit ?? PAGE_SIZE),
      skip: String(q.skip),
    });
    if (sort.sortBy) {
      params.set('sortBy', sort.sortBy);
      params.set('order', sort.order);
    }

    let path = '/products';
    if (q.query) {
      path = '/products/search';
      params.set('q', q.query);
    } 
    else if (q.category) {
      path = `/products/category/${q.category}`;
    }
    return this.http.get<ProductsResponse>(`${API}${path}?${params.toString()}`);
  }

  categories(): Observable<string[]> {
    return this.http.get<string[]>(`${API}/products/category-list`);
  }

  topRated(limit = 4): Observable<ProductsResponse> {
    return this.list({ skip: 0, query: '', category: '', sortId: 'rating', limit });
  }
}
