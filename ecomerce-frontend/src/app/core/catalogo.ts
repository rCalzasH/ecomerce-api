import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';

import { NuevoProducto, Producto } from './producto.model';

const URL = '/api/productos';

@Injectable({ providedIn: 'root' })
export class Catalogo {
  private readonly http = inject(HttpClient);

  private readonly _productos = signal<Producto[]>([]);
  private readonly _estado = signal<'cargando' | 'listo' | 'error'>('cargando');

  readonly productos = this._productos.asReadonly();
  readonly estado = this._estado.asReadonly();
  readonly porId = computed(() => new Map(this._productos().map((p) => [p.id, p])));

  cargar(): void {
    this._estado.set('cargando');
    this.http.get<Producto[]>(URL).subscribe({
      next: (productos) => {
        this._productos.set(productos);
        this._estado.set('listo');
      },
      error: () => this._estado.set('error'),
    });
  }

  crear(producto: NuevoProducto): Observable<Producto> {
    return this.http
      .post<Producto>(URL, producto)
      .pipe(tap((creado) => this._productos.update((lista) => [...lista, creado])));
  }

  borrar(id: number): Observable<void> {
    return this.http
      .delete<void>(URL, { params: { id } })
      .pipe(tap(() => this._productos.update((lista) => lista.filter((p) => p.id !== id))));
  }
}
