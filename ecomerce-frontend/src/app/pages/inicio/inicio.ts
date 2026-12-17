import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Catalogo } from '../../core/catalogo';
import { cartulinaDe } from '../../core/producto.model';
import { BotonCesta } from '../../shared/boton-cesta';
import { Cartel } from '../../shared/cartel';
import { EstadoCatalogo } from '../../shared/estado-catalogo';
import { Muro } from '../../shared/muro';

const NOVEDADES = 8;

@Component({
  selector: 'app-inicio',
  imports: [BotonCesta, Cartel, EstadoCatalogo, Muro, RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio {
  private readonly productos = inject(Catalogo).productos;

  protected readonly masBarato = computed(() =>
    this.productos().reduce((min, p) => (p.precio < min.precio ? p : min), this.productos()[0]),
  );
  protected readonly novedades = computed(() =>
    this.productos()
      .filter((p) => p !== this.masBarato())
      .slice(-NOVEDADES)
      .reverse(),
  );
  protected readonly color = cartulinaDe;
}
