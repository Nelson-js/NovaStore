import { Component } from '@angular/core';

@Component({
  selector: 'app-info',
  templateUrl: './info.html',
  styleUrl: './info.css',
})
export class Info {
  readonly items = [
    { label: 'Correo', value: 'ilopez@novastore.com', icon: 'M4 6h16v12H4z M4 7l8 6 8-6' },
    { label: 'Teléfono', value: '+502 2429 3500', icon: 'M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 4.5 6a2 2 0 0 1 2-2z' },
    { label: 'Ubicación', value: 'Ciudad de Guatemala', icon: 'M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z M12 11a2 2 0 1 0 0-.01' },
    { label: 'Horario', value: ['Lun – Vie · 9:00 a 18:00', 'Sab · 8:00 a 12:00'], icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7v5l3 2' },
  ];
}
