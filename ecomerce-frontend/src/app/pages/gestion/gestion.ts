import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroupDirective, ReactiveFormsModule, Validators } from '@angular/forms';

import { Catalogo } from '../../core/catalogo';
import { Producto, cartulinaDe } from '../../core/producto.model';
import { Cartel } from '../../shared/cartel';

@Component({
  selector: 'app-gestion',
  imports: [Cartel, CurrencyPipe, ReactiveFormsModule],
  templateUrl: './gestion.html',
  styleUrl: './gestion.scss',
})
export class Gestion {
  protected readonly catalogo = inject(Catalogo);

  protected readonly enviando = signal(false);
  protected readonly aviso = signal('');
  protected readonly error = signal('');
  /** Id del producto que está esperando confirmación para borrarse. */
  protected readonly porBorrar = signal<number | null>(null);

  protected readonly form = inject(FormBuilder).group({
    nombre: ['', [Validators.required, Validators.pattern(/\S/)]],
    precio: [
      null as number | null,
      [Validators.required, Validators.min(0.01), Validators.max(9_999_999)],
    ],
    descripcion: [''],
  });

  private readonly valores = toSignal(this.form.valueChanges, { initialValue: this.form.value });
  protected readonly vistaPrevia = computed(() => {
    const { nombre, precio } = this.valores();
    const ultimoId = Math.max(0, ...this.catalogo.productos().map((p) => p.id));
    return {
      nombre: nombre?.trim() || 'Nombre del producto',
      precio: Math.min(Math.max(precio ?? 0, 0), 9_999_999),
      color: cartulinaDe(ultimoId + 1),
    };
  });

  protected crear(directiva: FormGroupDirective): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.enviando()) return;

    const { nombre, precio, descripcion } = this.form.getRawValue();
    this.enviando.set(true);
    this.limpiarMensajes();
    this.catalogo
      .crear({
        nombre: nombre!.trim(),
        precio: Math.round(precio! * 100) / 100,
        descripcion: descripcion?.trim() ?? '',
      })
      .subscribe({
        next: (creado) => {
          this.enviando.set(false);
          directiva.resetForm();
          this.aviso.set(`«${creado.nombre}» añadido a la tienda.`);
        },
        error: () => {
          this.enviando.set(false);
          this.error.set('No se ha podido añadir el producto. Inténtalo de nuevo.');
        },
      });
  }

  protected borrar(producto: Producto): void {
    this.porBorrar.set(null);
    this.limpiarMensajes();
    this.catalogo.borrar(producto.id).subscribe({
      next: () => this.aviso.set(`«${producto.nombre}» borrado de la tienda.`),
      error: () => this.error.set(`No se ha podido borrar «${producto.nombre}».`),
    });
  }

  private limpiarMensajes(): void {
    this.aviso.set('');
    this.error.set('');
  }
}
