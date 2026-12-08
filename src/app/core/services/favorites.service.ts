import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Product } from '../models/product';
import { leerStore, guardarStore } from './storage';
import { NotificacionesService } from './notificaciones.service';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly notificaciones = inject(NotificacionesService);

  readonly ids = signal<number[]>(leerStore<number[]>('nova-favs', []));
  readonly count = computed(() => this.ids().length);

  constructor() {
    effect(() => guardarStore('nova-favs', this.ids()));
  }

  has(id: number): boolean {
    return this.ids().includes(id);
  }

  toggle(p: Product): void {
    const adding = !this.has(p.id);
    this.ids.update((f) => (adding ? [...f, p.id] : f.filter((x) => x !== p.id)));
    this.notificaciones.show(adding ? 'Añadido a favoritos' : 'Quitado de favoritos');
  }
}
