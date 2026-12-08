import { Component } from '@angular/core';

@Component({
  selector: 'app-beneficios',
  templateUrl: './beneficios.html',
  styleUrl: './beneficios.css',
})
export class Beneficios {
  readonly items = [
    { title: 'Envío rápido', text: 'Recibe tu pedido en pocos días.', icon: 'M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a1.5 1.5 0 1 0 0-.01M17 19a1.5 1.5 0 1 0 0-.01' },
    { title: 'Compra segura', text: 'Garantía en productos seleccionados.', icon: 'M12 3l8 3v6c0 4.5-3.2 7.6-8 9-4.8-1.4-8-4.5-8-9V6z M9 12l2 2 4-4' },
    { title: 'Devoluciones fáciles', text: 'Cambios y devoluciones sin complicaciones.', icon: 'M4 12a8 8 0 1 0 3-6.2M4 4v4h4' },
    { title: 'Soporte cercano', text: 'Te ayudamos con cualquier duda.', icon: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5a1 1 0 0 1-1-1zM20 14h-3v5h2a1 1 0 0 0 1-1z' },
  ];
}
