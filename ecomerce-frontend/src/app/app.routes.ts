import { Routes } from '@angular/router';

import { soloGestion } from './core/sesion';
import { Inicio } from './pages/inicio/inicio';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: Inicio, title: 'Super Chachi' },
  {
    path: 'productos',
    loadComponent: () => import('./pages/productos/productos').then((m) => m.Productos),
    title: 'Productos | Super Chachi',
  },
  {
    path: 'productos/:id',
    loadComponent: () => import('./pages/producto/producto').then((m) => m.FichaProducto),
    title: 'Producto | Super Chachi',
  },
  {
    path: 'cesta',
    loadComponent: () => import('./pages/cesta/cesta').then((m) => m.PaginaCesta),
    title: 'Tu cesta | Super Chachi',
  },
  {
    path: 'logIn',
    loadComponent: () => import('./pages/log-in/log-in').then((m) => m.LogIn),
    title: 'Entrar | Super Chachi',
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register').then((m) => m.Register),
    title: 'Crear cuenta | Super Chachi',
  },
  {
    path: 'gestion',
    loadComponent: () => import('./pages/gestion/gestion').then((m) => m.Gestion),
    canActivate: [soloGestion],
    title: 'Gestionar productos | Super Chachi',
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/no-encontrada/no-encontrada').then((m) => m.NoEncontrada),
    title: 'Página no encontrada | Super Chachi',
  },
];
