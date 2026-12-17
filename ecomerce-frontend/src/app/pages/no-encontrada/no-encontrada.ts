import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-no-encontrada',
  imports: [RouterLink],
  template: `
    <div class="pagina">
      <h1>Este pasillo no existe</h1>
      <p>La dirección no corresponde a ninguna página de la tienda.</p>
      <a class="boton" routerLink="/inicio">Ir al inicio</a>
    </div>
  `,
  styles: `
    .pagina {
      display: grid;
      justify-items: start;
      gap: 1rem;
    }
  `,
})
export class NoEncontrada {}
