import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { Sesion } from './sesion';

describe('Sesion', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
  });

  it('manda la contraseña en el cuerpo y nunca la guarda', () => {
    const sesion = TestBed.inject(Sesion);
    sesion.entrar('ana@ejemplo.com', 'secreta+1').subscribe();

    const peticion = TestBed.inject(HttpTestingController).expectOne('/api/usuarios/login');
    expect(peticion.request.body.toString()).toBe('email=ana@ejemplo.com&password=secreta%2B1');
    peticion.flush({
      id: 1,
      name: 'Ana1',
      email: 'ana@ejemplo.com',
      rol: 'usuario',
      password: 'secreta+1',
    });

    expect(sesion.usuario()?.name).toBe('Ana1');
    expect(localStorage.getItem('superchachi.sesion')).not.toContain('secreta');

    sesion.salir();
    expect(sesion.puedeGestionar()).toBe(false);
  });
});
