import { Injectable, effect, signal } from '@angular/core';
import { Theme } from '../models/product';
import { leerStore, guardarStore } from './storage';

@Injectable({ providedIn: 'root' })
export class TemaService {
  readonly theme = signal<Theme>(this.initial());

  constructor() {
    effect(() => {
      const t = this.theme();
      document.documentElement.dataset['theme'] = t;
      guardarStore('nova-theme', t);
    });
  }

  toggle(): void {
    this.theme.update((t) => (t === 'light' ? 'dark' : 'light'));
  }

  private initial(): Theme {
    const saved = leerStore<Theme | null>('nova-theme', null);
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
}
