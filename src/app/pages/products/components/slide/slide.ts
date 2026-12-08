import { Component, DestroyRef, inject, output, signal } from '@angular/core';

export type SlideAction = 'catalog' | 'deals' | 'top';

interface SlideData {
  id: string;
  image: string;
  eyebrow: string;
  title: string;
  accent: string;
  text: string;
  cta: string;
  action: SlideAction;
}

/** Carrusel de portada: autoplay, flechas, puntos y deslizar con el dedo. */
@Component({
  selector: 'app-slide',
  templateUrl: './slide.html',
  styleUrl: './slide.css',
})
export class Slide {
  /** Acción del botón del slide activo; la página decide qué hacer. */
  readonly cta = output<SlideAction>();

readonly slides: SlideData[] = [
  {
    id: 'bienvenida',
    image: 'assets/images/2.jpg',
    eyebrow: 'Nueva colección',
    title: 'Todo lo que buscas,',
    accent: 'en una sola estrella.',
    text: 'Belleza, tecnología, hogar y moda. Filtra, compara y guarda tus favoritos.',
    cta: 'Explorar catálogo',
    action: 'catalog',
  },
  {
    id: 'ofertas',
    image: 'assets/images/3.jpg',
    eyebrow: 'Ofertas de temporada',
    title: 'Descuentos que',
    accent: 'brillan de verdad.',
    text: 'Ordena el catálogo por mayor descuento y encuentra tu próxima compra inteligente.',
    cta: 'Ver ofertas',
    action: 'deals',
  },
  {
    id: 'top',
    image: 'assets/images/4.jpg',
    eyebrow: 'Elegidos por la comunidad',
    title: 'Los mejor valorados,',
    accent: 'a un clic.',
    text: 'Los productos con las mejores reseñas, listos para llevar.',
    cta: 'Ver el top',
    action: 'top',
  },
];

  readonly index = signal(0);
  readonly paused = signal(false);
  private touchX = 0;

  constructor() {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      const timer = setInterval(() => {
        if (!this.paused()) this.next();
      }, 6000);
      inject(DestroyRef).onDestroy(() => clearInterval(timer));
    }
  }

  next(): void {
    this.index.update((i) => (i + 1) % this.slides.length);
  }

  prev(): void {
    this.index.update((i) => (i - 1 + this.slides.length) % this.slides.length);
  }

  go(i: number): void {
    this.index.set(i);
  }

  onTouchStart(e: TouchEvent): void {
    this.touchX = e.changedTouches[0].clientX;
  }

  onTouchEnd(e: TouchEvent): void {
    const dx = e.changedTouches[0].clientX - this.touchX;
    if (Math.abs(dx) > 50) {
      if (dx < 0) this.next();
      else this.prev();
    }
  }
}
