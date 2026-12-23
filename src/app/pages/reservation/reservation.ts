import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PickupDay, Reservation } from '../../core/models/reservation';
import { ReservationService } from '../../core/services/reservation.service';

type Step = 'select' | 'summary' | 'done';

@Component({
  selector: 'app-reservation',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css',
})
export class ReservationPage {
  private readonly service = inject(ReservationService);

  readonly product = this.service.product;
  readonly days = computed(() => {
    const product = this.product();
    return product ? this.service.availableDays(product.id) : [];
  });

  readonly step = signal<Step>('select');
  readonly day = signal<PickupDay | null>(null);
  readonly time = signal('');
  readonly reservation = signal<Reservation | null>(null);

  selectDay(day: PickupDay): void {
    this.day.set(day);
    this.time.set('');
  }

  review(): void {
    if (this.day() && this.time()) this.step.set('summary');
  }

  edit(): void {
    this.step.set('select');
  }

  confirm(): void {
    const product = this.product();
    const day = this.day();
    if (!product || !day || !this.time()) return;
    this.reservation.set(this.service.confirm(product, day, this.time()));
    this.step.set('done');
  }
}
