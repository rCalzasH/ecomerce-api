export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  descripcion: string | null;
}

export type NuevoProducto = Omit<Producto, 'id'>;

const CARTULINAS = ['amarillo', 'rosa', 'verde', 'naranja'] as const;
export type Cartulina = (typeof CARTULINAS)[number];

/** Cada producto conserva siempre el mismo color de cartel, en el listado, la ficha y la cesta. */
export function cartulinaDe(id: number): Cartulina {
  return CARTULINAS[Math.abs(id - 1) % CARTULINAS.length];
}
