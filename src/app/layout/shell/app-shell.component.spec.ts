import { CATALOG_PROCESS_MENU_TREE } from '../../shared/utils/process-tree.util';

describe('Proceso del catálogo APM', () => {
  it('mantiene disponible la ruta de Configuración de Estructuras de la APM', () => {
    expect(CATALOG_PROCESS_MENU_TREE[0].children![0].children![0].children!.map(nodo => nodo.moduleRoute)).toEqual([
      '/procesos/configuracion-estructuras-apm',
      undefined,
      undefined,
    ]);
  });
});
