import { PRESUPUESTO_ROUTES } from './presupuesto.routes';

describe('PRESUPUESTO_ROUTES', () => {
  it('expone las rutas públicas de Configuración de Estructuras de la APM', () => {
    expect(PRESUPUESTO_ROUTES.map(route => route.path)).toEqual([
      'procesos/configuracion-estructuras-apm/nuevo',
      'procesos/configuracion-estructuras-apm',
      'procesos/catalogo-archivos-apm/nuevo',
      'procesos/catalogo-archivos-apm',
    ]);
  });

  it('redirige las rutas históricas hacia las rutas públicas vigentes', () => {
    expect(PRESUPUESTO_ROUTES[2].pathMatch).toBe('full');
    expect(PRESUPUESTO_ROUTES[2].redirectTo).toBe('procesos/configuracion-estructuras-apm/nuevo');
    expect(PRESUPUESTO_ROUTES[3].pathMatch).toBe('full');
    expect(PRESUPUESTO_ROUTES[3].redirectTo).toBe('procesos/configuracion-estructuras-apm');
  });
});
