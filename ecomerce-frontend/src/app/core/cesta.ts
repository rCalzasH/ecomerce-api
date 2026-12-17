import { Injectable, computed, effect, inject, signal } from '@angular/core';

import { guardar, leer } from './almacen';
import { Catalogo } from './catalogo';
import { Producto } from './producto.model';

const CLAVE = 'superchachi.cesta';

export interface LineaCesta {
  producto: Producto;
  cantidad: number;
  /** En céntimos, para no acumular errores de coma flotante. */
  importe: number;
}

/** Guarda solo id y cantidad: nombre y precio salen siempre del catálogo actual. */
@Injectable({ providedIn: 'root' })
export class Cesta {
  private readonly catalogo = inject(Catalogo);
  private readonly cantidades = signal<Record<number, number>>(leer(CLAVE, {}));

  readonly lineas = computed<LineaCesta[]>(() => {
    const productos = this.catalogo.porId();
    return Object.entries(this.cantidades()).flatMap(([id, cantidad]) => {
      const producto = productos.get(Number(id));
      return producto
        ? [{ producto, cantidad, importe: Math.round(producto.precio * 100) * cantidad }]
        : [];
    });
  });
  readonly unidades = computed(() => this.lineas().reduce((n, l) => n + l.cantidad, 0));
  readonly total = computed(() => this.lineas().reduce((n, l) => n + l.importe, 0) / 100);

  constructor() {
    effect(() => guardar(CLAVE, this.cantidades()));
  }

  cantidadDe(id: number): number {
    return this.cantidades()[id] ?? 0;
  }

  anadir(id: number, cantidad = 1): void {
    this.fijar(id, this.cantidadDe(id) + cantidad);
  }

  fijar(id: number, cantidad: number): void {
    this.cantidades.update((actual) => {
      const { [id]: _, ...resto } = actual;
      return cantidad > 0 ? { ...resto, [id]: cantidad } : resto;
    });
  }

  quitar(id: number): void {
    this.fijar(id, 0);
  }
}
