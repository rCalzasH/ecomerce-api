import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { Sesion } from '../../core/sesion';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private readonly sesion = inject(Sesion);
  private readonly router = inject(Router);

  readonly volver = input<string>();
  protected readonly enviando = signal(false);
  protected readonly error = signal('');
  protected readonly form = inject(NonNullableFormBuilder).group({
    // Mismas reglas que UsuarioServiceImpl.valName en la API.
    name: ['', [Validators.required, Validators.minLength(4), Validators.pattern(/^[^@+{}[\]-]*$/)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  protected registrar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.enviando()) return;

    const { name, email, password } = this.form.getRawValue();
    this.enviando.set(true);
    this.error.set('');
    this.sesion.registrar(name, email, password).subscribe({
      next: () => this.router.navigateByUrl(this.volver() ?? '/inicio'),
      error: (e: HttpErrorResponse) => {
        this.enviando.set(false);
        this.error.set(
          e.status === 409
            ? 'Ese nombre de usuario no es válido. Prueba con otro.'
            : 'No se ha podido conectar con la tienda. Inténtalo de nuevo.',
        );
      },
    });
  }
}
