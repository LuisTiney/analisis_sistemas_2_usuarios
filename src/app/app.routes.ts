import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', loadComponent: () => import('./home/home/home').then(m => m.HomeComponent) },
  { path: 'nosotros', loadComponent: () => import('./pages/nosotros/nosotros').then(m => m.NosotrosComponent) },
  { path: 'lineas', loadComponent: () => import('./pages/lineas-produccion/lineas-produccion').then(m => m.LineasProduccionComponent) },
  { path: 'contacto', loadComponent: () => import('./pages/contacto/contacto').then(m => m.ContactoComponent) },
  { path: 'login', loadComponent: () => import('./auth/login/login').then(m => m.LoginComponent) },

  // Nuevas rutas para Admin y Colaborador
  { path: 'admin', loadComponent: () => import('./admin/admin').then(m => m.AdminComponent) },
  { path: 'colaborador', loadComponent: () => import('./colaborador/colaborador').then(m => m.ColaboradorComponent) }
];
