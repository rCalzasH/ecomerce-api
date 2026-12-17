import { CurrencyPipe, formatNumber } from '@angular/common';
import { Component, computed, input } from '@angular/core';

import { Cartulina } from '../core/producto.model';

/**
 * Cartel de precio. Es la imagen de cada producto: el precio se estira o se estrecha según sus
 * cifras para llenar siempre el ancho de la cartulina.
 */
@Component({
  selector: 'app-cartel',
  imports: [CurrencyPipe],
  templateUrl: './cartel.html',
  styleUrl: './cartel.scss',
  host: { '[class]': 'color()' },
})
export class Cartel {
  readonly precio = input.required<number>();
  readonly color = input.required<Cartulina>();

  private readonly partes = computed(() =>
    formatNumber(this.precio(), 'es', '1.2-2').split(','),
  );
  protected readonly euros = computed(() => this.partes()[0]);
  protected readonly centimos = computed(() => this.partes()[1]);
  protected readonly cifras = computed(() => Math.min(this.euros().replace('.', '').length, 7));
}
