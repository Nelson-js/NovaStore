import { Product } from './product';

export interface PickupSlot {
  time: string;
  available: boolean;
}

export interface PickupDay {
  date: Date;
  label: string;
  slots: PickupSlot[];
}

export interface Reservation {
  code: string;
  product: Product;
  day: PickupDay;
  time: string;
}
