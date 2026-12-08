import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Beneficios } from './components/beneficios/beneficios';
import { Destacados } from './components/destacados/destacados';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Beneficios, Destacados],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
