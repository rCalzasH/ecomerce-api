import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { Catalogo } from './core/catalogo';
import { Cesta } from './core/cesta';
import { Sesion } from './core/sesion';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly router = inject(Router);
  protected readonly sesion = inject(Sesion);
  protected readonly cesta = inject(Cesta);

  constructor() {
    inject(Catalogo).cargar();
  }

  protected salir(): void {
    this.sesion.salir();
    this.router.navigateByUrl('/inicio');
  }
}
