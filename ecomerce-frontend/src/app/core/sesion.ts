import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Observable, map, tap } from 'rxjs';

import { guardar, leer } from './almacen';

const URL = '/api/usuarios';
const CLAVE = 'superchachi.sesion';

export interface Usuario {
  id: number;
  name: string;
  email: string;
  rol: 'usuario' | 'administrador';
}

@Injectable({ providedIn: 'root' })
export class Sesion {
  private readonly http = inject(HttpClient);
  private readonly _usuario = signal<Usuario | null>(leer(CLAVE, null));

  readonly usuario = this._usuario.asReadonly();

  /**
   * La API todavía no permite crear administradores, así que de momento gestiona cualquiera con
   * cuenta. Cuando se pueda, cambiar a: this._usuario()?.rol === 'administrador'
   */
  readonly puedeGestionar = computed(() => this._usuario() !== null);

  registrar(name: string, email: string, password: string): Observable<Usuario> {
    return this.abrir(URL, { name, email, password });
  }

  entrar(email: string, password: string): Observable<Usuario> {
    return this.abrir(`${URL}/login`, { email, password });
  }

  salir(): void {
    this.establecer(null);
  }

  private abrir(url: string, datos: Record<string, string>): Observable<Usuario> {
    // Como formulario en el cuerpo, no en la URL, para que la contraseña no acabe en los logs.
    const cuerpo = new HttpParams({ fromObject: datos });
    return this.http.post<Usuario>(url, cuerpo).pipe(
      // La API devuelve también la contraseña: nos quedamos solo con lo que hace falta.
      map(({ id, name, email, rol }) => ({ id, name, email, rol })),
      tap((usuario) => this.establecer(usuario)),
    );
  }

  private establecer(usuario: Usuario | null): void {
    this._usuario.set(usuario);
    guardar(CLAVE, usuario);
  }
}

export const soloGestion: CanActivateFn = (_ruta, estado) =>
  inject(Sesion).puedeGestionar() ||
  inject(Router).createUrlTree(['/logIn'], { queryParams: { volver: estado.url } });
