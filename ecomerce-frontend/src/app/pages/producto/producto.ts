import { Component, computed, inject, input, numberAttribute } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Catalogo } from '../../core/catalogo';
import { cartulinaDe } from '../../core/producto.model';
import { BotonCesta } from '../../shared/boton-cesta';
import { Cartel } from '../../shared/cartel';
import { EstadoCatalogo } from '../../shared/estado-catalogo';

@Component({
  selector: 'app-ficha-producto',
  imports: [BotonCesta, Cartel, EstadoCatalogo, RouterLink],
  templateUrl: './producto.html',
  styleUrl: './producto.scss',
})
export class FichaProducto {
  private readonly catalogo = inject(Catalogo);

  /** Viene del parámetro :id de la ruta. */
  readonly id = input.required({ transform: numberAttribute });
  protected readonly producto = computed(() => this.catalogo.porId().get(this.id()));
  protected readonly color = cartulinaDe;
}
