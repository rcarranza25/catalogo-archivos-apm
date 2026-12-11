import { CatalogoArchivosApmStateService } from './catalogo-archivos-apm-state.service';
import { materializarDatosBase } from './data/apm-data.factory';

describe('CatalogoArchivosApmStateService', () => {
  it('restaura una nueva materialización BASE sin referencias compartidas', () => {
    const estado = new CatalogoArchivosApmStateService();
    estado.inicializarUnaVez(materializarDatosBase());
    const inicial = estado.archivos();

    (inicial[0].atributos[0] as { nombre: string }).nombre = 'CAMBIO_DE_SESION';
    estado.restablecer(materializarDatosBase());

    expect(estado.archivos()).not.toBe(inicial);
    expect((estado.archivos()[0].atributos[0] as { nombre: string }).nombre).toBe('PLIEGO');
  });
});
