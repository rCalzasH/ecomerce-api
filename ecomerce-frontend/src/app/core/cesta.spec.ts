import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { Catalogo } from './catalogo';
import { Cesta } from './cesta';

const PRODUCTOS = [
  { id: 1, nombre: 'Pan', precio: 0.1, descripcion: '' },
  { id: 2, nombre: 'Café', precio: 0.2, descripcion: '' },
];

describe('Cesta', () => {
  function preparar() {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const catalogo = TestBed.inject(Catalogo);
    const http = TestBed.inject(HttpTestingController);
    catalogo.cargar();
    http.expectOne('/api/productos').flush(PRODUCTOS);
    return { catalogo, http, cesta: TestBed.inject(Cesta) };
  }

  beforeEach(() => localStorage.clear());

  it('suma unidades e importes sin errores de coma flotante', () => {
    const { cesta } = preparar();
    cesta.anadir(1);
    cesta.anadir(2);
    cesta.anadir(1, 2);
    expect(cesta.unidades()).toBe(4);
    expect(cesta.total()).toBe(0.5);
  });

  it('quita la línea al bajar a cero', () => {
    const { cesta } = preparar();
    cesta.anadir(1);
    cesta.fijar(1, 0);
    expect(cesta.lineas()).toEqual([]);
  });

  it('deja de contar un producto borrado del catálogo', () => {
    const { catalogo, http, cesta } = preparar();
    cesta.anadir(1);
    cesta.anadir(2);
    catalogo.borrar(1).subscribe();
    http.expectOne({ method: 'DELETE', url: '/api/productos?id=1' }).flush(null);
    expect(cesta.lineas().map((l) => l.producto.id)).toEqual([2]);
  });

  it('recupera la cesta guardada', () => {
    localStorage.setItem('superchachi.cesta', '{"2":3}');
    expect(preparar().cesta.unidades()).toBe(3);
  });
});
