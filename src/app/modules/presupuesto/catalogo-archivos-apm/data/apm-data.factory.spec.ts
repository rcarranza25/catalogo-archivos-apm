import { BASE_SEED } from './apm-base.seed';
import { materializarDatosBase } from './apm-data.factory';

describe('Banco maestro de datos APM', () => {
  it('conserva el inventario BASE actual', () => {
    const datos = materializarDatosBase();

    expect(datos.map((archivo) => archivo.id)).toEqual([201, 202, 203, 204, 205, 11, 12, 13, 14, 15, 101, 103, 104]);
    expect(datos.filter((archivo) => archivo.anio === '2025')).toHaveSize(5);
    expect(datos.filter((archivo) => archivo.anio === '2026')).toHaveSize(5);
    expect(datos.filter((archivo) => archivo.anio === '2027').map((archivo) => archivo.id)).toEqual([101, 103, 104]);
    expect(datos.find((archivo) => archivo.id === 101)?.firmantes).toEqual(['Responsable de presupuesto']);
  });

  it('materializa históricos coherentes con sus modelos y relaciones del mismo año', () => {
    const datos = materializarDatosBase();
    const historicos = datos.filter((archivo) => archivo.anio !== '2027');

    for (const archivo of historicos) {
      expect(archivo.atributos.every((valor) => typeof valor !== 'string')).toBeTrue();
      expect(archivo.firmantes.every((valor) => typeof valor !== 'string')).toBeTrue();
      expect(new Set(archivo.atributos.map((valor) => typeof valor === 'string' ? valor : valor.codigo)).size).toBe(archivo.atributos.length);
      expect(archivo.reglas.every((regla) => {
        const padre = datos.find((item) => item.id === Number(regla.archivoPadre));
        return !regla.archivoPadre || (padre?.anio === archivo.anio && regla.montosARevisar?.every((monto) => monto === 'ASIGNACION'));
      })).toBeTrue();
      expect(archivo.referencias.every((referencia) => typeof referencia === 'string' || referencia.catalogoRelacional === '15 - Objeto del Gasto por Fuente')).toBeTrue();
    }
  });

  it('materializa instancias independientes sin alterar la semilla', () => {
    const primera = materializarDatosBase();
    const segunda = materializarDatosBase();
    const atributo = primera.find((archivo) => archivo.id === 101)?.atributos[0];

    expect(primera).not.toBe(segunda);
    expect(primera[0].atributos).not.toBe(segunda[0].atributos);
    expect(Object.isFrozen(BASE_SEED)).toBeTrue();
    if (atributo && typeof atributo !== 'string') atributo.nombre = 'CAMBIO_LOCAL';

    expect((segunda.find((archivo) => archivo.id === 101)?.atributos[0] as { nombre: string }).nombre).toBe('PLIEGO');
    expect((BASE_SEED.find((archivo) => archivo.id === 101)?.atributos[0] as { nombre: string }).nombre).toBe('PLIEGO');
  });
});
