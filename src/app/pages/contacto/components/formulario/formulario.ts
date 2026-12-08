import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NotificacionesService } from '../../../../core/services/notificaciones.service';

type Field = 'nombre' | 'correo' | 'mensaje';

@Component({
  selector: 'app-formulario',
  imports: [ReactiveFormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
  private readonly notificaciones = inject(NotificacionesService);

  readonly maxMensaje = 500;
  readonly form = inject(NonNullableFormBuilder).group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    correo: ['', [Validators.required, Validators.email]],
    asunto: ['consulta'],
    mensaje: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]],
  });

  readonly sending = signal(false);
  readonly sent = signal(false);

  error(name: Field): string {
    const c = this.form.controls[name];
    if (!c.touched || !c.errors) return '';
    if (c.errors['required']) return 'Este campo es obligatorio.';
    if (c.errors['email']) return 'Escribe un correo válido.';
    if (c.errors['minlength']) {
      return `Escribe al menos ${c.errors['minlength'].requiredLength} caracteres.`;
    }
    return 'Revisa este campo.';
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sending.set(true);
    setTimeout(() => {
      this.sending.set(false);
      this.sent.set(true);
      this.notificaciones.show('Mensaje enviado. ¡Gracias por escribirnos!');
    }, 1000);
  }

  reset(): void {
    this.form.reset({ nombre: '', correo: '', asunto: 'consulta', mensaje: '' });
    this.sent.set(false);
  }
}
