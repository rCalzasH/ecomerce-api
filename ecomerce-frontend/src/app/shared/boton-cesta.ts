import { Component, computed, inject, input } from '@angular/core';

import { Cesta } from '../core/cesta';
import { Producto } from '../core/producto.model';

@Component({
  selector: 'app-boton-cesta',
  template: `
    <button type="button" class="boton" (click)="cesta.anadir(producto().id)">
      Añadir a la cesta
      <span class="solo-lectores">: {{ producto().nombre }}</span>
    </button>
    <span class="cuenta" role="status">{{ enCesta() ? enCesta() + ' en la cesta' : '' }}</span>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.35rem 0.75rem;
    }
    .cuenta {
      font-size: 0.9375rem;
      font-weight: 650;
    }
  `,
})
export class BotonCesta {
  protected readonly cesta = inject(Cesta);
  readonly producto = input.required<Producto>();
  protected readonly enCesta = computed(() => this.cesta.cantidadDe(this.producto().id));
}
