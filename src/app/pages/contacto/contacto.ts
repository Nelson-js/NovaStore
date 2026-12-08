import { Component } from '@angular/core';
import { Formulario } from './components/formulario/formulario';
import { Info } from './components/info/info';

@Component({
  selector: 'app-contacto',
  imports: [Info, Formulario],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css',
})
export class Contacto {}
