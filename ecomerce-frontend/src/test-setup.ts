// Desde Node 25, el localStorage global de Node (sin valor) tapa al de jsdom en los tests.
if (!globalThis.localStorage) {
  const datos = new Map<string, string>();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: (clave: string) => datos.get(clave) ?? null,
      setItem: (clave: string, valor: string) => void datos.set(clave, valor),
      removeItem: (clave: string) => void datos.delete(clave),
      clear: () => datos.clear(),
    },
  });
}
