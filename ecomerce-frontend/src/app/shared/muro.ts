import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Producto, cartulinaDe } from '../core/producto.model';
import { BotonCesta } from './boton-cesta';
import { Cartel } from './cartel';

@Component({
  selector: 'app-muro',
  imports: [BotonCesta, Cartel, RouterLink],
  template: `
    <ul class="muro">
      @for (producto of productos(); track producto.id) {
        <li>
          <app-cartel [precio]="producto.precio" [color]="color(producto.id)">
            <a nombre [routerLink]="['/productos', producto.id]">{{ producto.nombre }}</a>
            <app-boton-cesta [producto]="producto" />
          </app-cartel>
        </li>
      }
    </ul>
  `,
  styles: `
    li {
      display: grid;
      min-height: 16rem;
    }
    a:not(:hover) {
      text-decoration: none;
    }
  `,
})
export class Muro {
  readonly productos = input.required<Producto[]>();
  protected readonly color = cartulinaDe;
}
