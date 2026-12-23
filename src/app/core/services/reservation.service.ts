import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product';
import { PickupDay, Reservation } from '../models/reservation';

const TIMES = ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private readonly selected = signal<Product | null>(null);
  readonly product = this.selected.asReadonly();

  select(product: Product): void {
    this.selected.set(product);
  }

  clear(): void {
    this.selected.set(null);
  }

  /** Próximos 7 días hábiles (sin domingos) a partir de mañana. */
  availableDays(productId: number): PickupDay[] {
    const format = new Intl.DateTimeFormat('es-GT', { weekday: 'short', day: 'numeric', month: 'short' });
    const days: PickupDay[] = [];
    const date = new Date();
    date.setHours(0, 0, 0, 0);

    while (days.length < 7) {
      date.setDate(date.getDate() + 1);
      if (date.getDay() === 0) continue;

      days.push({
        date: new Date(date),
        label: format.format(date),
        // Patrón fijo para que los horarios ocupados no cambien al volver a entrar.
        slots: TIMES.map((time, i) => ({ time, available: (productId + date.getDate() + i) % 4 !== 0 })),
      });
    }
    return days;
  }

  confirm(product: Product, day: PickupDay, time: string): Reservation {
    const code = `NS-${Date.now().toString(36).slice(-6).toUpperCase()}`;
    return { code, product, day, time };
  }
}
