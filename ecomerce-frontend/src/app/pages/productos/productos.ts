import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Catalogo } from '../../core/catalogo';
import { Producto } from '../../core/producto.model';
import { EstadoCatalogo } from '../../shared/estado-catalogo';
import { Muro } from '../../shared/muro';

type Orden = 'nuevos' | 'baratos' | 'caros' | 'nombre';

const COMPARAR: Record<Orden, (a: Producto, b: Producto) => number> = {
  nuevos: (a, b) => b.id - a.id,
  baratos: (a, b) => a.precio - b.precio,
  caros: (a, b) => b.precio - a.precio,
  nombre: (a, b) => a.nombre.localeCompare(b.nombre, 'es'),
};

/** Sin mayúsculas ni tildes, para que "cafe" encuentre "Café". */
const normalizar = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase();

@Component({
  selector: 'app-productos',
  imports: [EstadoCatalogo, FormsModule, Muro],
  templateUrl: './productos.html',
  styleUrl: './productos.scss',
})
export class Productos {
  private readonly productos = inject(Catalogo).productos;

  protected readonly busqueda = signal('');
  protected readonly orden = signal<Orden>('nuevos');
  protected readonly visibles = computed(() => {
    const texto = normalizar(this.busqueda().trim());
    return this.productos()
      .filter((p) => normalizar(`${p.nombre} ${p.descripcion ?? ''}`).includes(texto))
      .sort(COMPARAR[this.orden()]);
  });
}
