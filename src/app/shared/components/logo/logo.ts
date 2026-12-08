import { Component, inject } from '@angular/core';
import { TemaService } from '../../../core/services/tema.service';

@Component({
  selector: 'app-logo',
  templateUrl: './logo.html',
  styleUrl: './logo.css',
})
export class Logo {
  readonly themeService = inject(TemaService);
}