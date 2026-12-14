import { Product } from '../models/product';

export function prettyCategory(slug: string): string {
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function starsWidth(rating: number): string {
  return `${Math.round((rating / 5) * 100)}%`;
}

export function originalPrice(p: Product): number {
  const d = p.discountPercentage;
  return d > 0 && d < 100 ? p.price / (1 - d / 100) : p.price;
}

export function stockLabel(p: Product): string {
  if (p.stock <= 0) return 'Agotado';
  if (p.stock <= 50) return `¡Últimas ${p.stock} unidades!`;
  return 'En stock';
}

export function markLoaded(ev: Event): void {
  (ev.target as HTMLImageElement).classList.add('loaded');
}
