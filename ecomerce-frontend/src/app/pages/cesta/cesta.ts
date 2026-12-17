import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Cesta } from '../../core/cesta';
import { cartulinaDe } from '../../core/producto.model';
import { EstadoCatalogo } from '../../shared/estado-catalogo';

@Component({
  selector: 'app-pagina-cesta',
  imports: [CurrencyPipe, EstadoCatalogo, RouterLink],
  templateUrl: './cesta.html',
  styleUrl: './cesta.scss',
})
export class PaginaCesta {
  protected readonly cesta = inject(Cesta);
  protected readonly color = cartulinaDe;
}
