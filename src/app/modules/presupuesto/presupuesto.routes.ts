import { Routes } from '@angular/router';

export const PRESUPUESTO_ROUTES: Routes = [{
  path: 'procesos/configuracion-estructuras-apm/nuevo',
  title: 'Catálogo de Archivos de la APM',
  loadComponent: () => import('./catalogo-archivos-apm/catalogo-archivos-apm.component').then(m => m.CatalogoArchivosApmComponent),
}, {
  path: 'procesos/configuracion-estructuras-apm',
  title: 'Catálogo de Archivos de la APM',
  loadComponent: () => import('./catalogo-archivos-apm/catalogo-archivos-apm.component').then(m => m.CatalogoArchivosApmComponent),
}, {
  path: 'procesos/catalogo-archivos-apm/nuevo',
  pathMatch: 'full',
  redirectTo: 'procesos/configuracion-estructuras-apm/nuevo',
}, {
  path: 'procesos/catalogo-archivos-apm',
  pathMatch: 'full',
  redirectTo: 'procesos/configuracion-estructuras-apm',
}];
