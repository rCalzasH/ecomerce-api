# Super Chachi, frontend

Tienda en Angular 21 para la API de `../ecomerce-api`.

## Arrancar en local

Hace falta Node 24 (o 22.12+) y Java 21+.

```bash
# Terminal 1, en ecomerce-api
sh ./mvnw spring-boot:run      # http://localhost:8001/api

# Terminal 2, en ecomerce-frontend
npm install
npm start                      # http://localhost:4200
```

`proxy.conf.json` reenvía `/api` al backend, así que no hace falta configurar CORS.
Los productos viven en la memoria de la API: al reiniciarla, la tienda vuelve a estar vacía.

## Otros comandos

```bash
npm test -- --no-watch
npm run build
npm run serve:ssr:ecomerce-frontend   # http://localhost:4000; API_URL cambia el backend
```

## Estructura

- `src/app/core`: catálogo, cesta y sesión (servicios con signals) y modelos.
- `src/app/shared`: el cartel de precio y las piezas que lo usan.
- `src/app/pages`: una carpeta por página.
- `src/styles.scss`: colores, tipografías y estilos comunes.
