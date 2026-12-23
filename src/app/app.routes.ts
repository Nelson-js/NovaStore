import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'NOVA Store',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'productos',
    title: 'Productos · NOVA Store',
    loadComponent: () => import('./pages/products/products').then((m) => m.Products),
  },
  {
    path: 'contacto',
    title: 'Contacto · NOVA Store',
    loadComponent: () => import('./pages/contacto/contacto').then((m) => m.Contacto),
  },
  {
    path: 'reservar',
    loadComponent: () =>
      import('./pages/reservation/reservation').then((m) => m.ReservationPage),
  },
  { path: '**', redirectTo: '' },
];
