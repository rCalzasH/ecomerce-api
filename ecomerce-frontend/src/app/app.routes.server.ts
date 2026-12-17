import { RenderMode, ServerRoute } from '@angular/ssr';

// La sesión y la cesta viven en el navegador, así que las páginas se pintan allí.
export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Client,
  },
];
