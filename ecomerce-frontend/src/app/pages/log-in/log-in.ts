import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { Sesion } from '../../core/sesion';

@Component({
  selector: 'app-log-in',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './log-in.html',
  styleUrl: './log-in.scss',
})
export class LogIn {
  private readonly sesion = inject(Sesion);
  private readonly router = inject(Router);

  /** Página a la que volver después de entrar (?volver=/gestion). */
  readonly volver = input<string>();
  protected readonly enviando = signal(false);
  protected readonly error = signal('');
  protected readonly form = inject(NonNullableFormBuilder).group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  protected entrar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.enviando()) return;

    const { email, password } = this.form.getRawValue();
    this.enviando.set(true);
    this.error.set('');
    this.sesion.entrar(email, password).subscribe({
      next: () => this.router.navigateByUrl(this.volver() ?? '/inicio'),
      error: (e: HttpErrorResponse) => {
        this.enviando.set(false);
        this.error.set(
          e.status === 401 || e.status === 404
            ? 'El correo o la contraseña no son correctos.'
            : 'No se ha podido conectar con la tienda. Inténtalo de nuevo.',
        );
      },
    });
  }
}
