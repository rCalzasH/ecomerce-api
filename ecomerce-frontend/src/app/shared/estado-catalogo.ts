import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Catalogo } from '../core/catalogo';

/** Muestra su contenido solo cuando hay productos; si no, explica por qué no los hay. */
@Component({
  selector: 'app-estado-catalogo',
  imports: [RouterLink],
  template: `
    @switch (catalogo.estado()) {
      @case ('cargando') {
        <p role="status">Cargando productos…</p>
      }
      @case ('error') {
        <div class="aviso" role="alert">
          <h2>No hay conexión con la tienda</h2>
          <p>Comprueba que la API está en marcha y vuelve a intentarlo.</p>
          <button type="button" class="boton" (click)="catalogo.cargar()">Reintentar</button>
        </div>
      }
      @default {
        @if (catalogo.productos().length) {
          <ng-content />
        } @else {
          <div class="aviso">
            <h2>Los estantes están vacíos</h2>
            <p>Cuando se añada el primer producto, aparecerá aquí.</p>
            <a class="boton" routerLink="/gestion">Añadir un producto</a>
          </div>
        }
      }
    }
  `,
  styles: `
    .aviso {
      display: grid;
      justify-items: start;
      gap: 0.75rem;
      padding: clamp(1.5rem, 5vw, 3rem);
      background: var(--baldosa);
    }
  `,
})
export class EstadoCatalogo {
  protected readonly catalogo = inject(Catalogo);
}
