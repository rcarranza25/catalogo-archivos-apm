import { SEMILLA_APM } from './apm-seed-selector';
import type { Archivo } from './apm-data.types';

/** Produce un conjunto editable sin compartir referencias con la semilla ni otras instancias. */
export const materializarDatosBase = (): Archivo[] =>
  (structuredClone(SEMILLA_APM) as Archivo[]).map((archivo, indice) => ({
    ...archivo,
    // Metadata interna del demo: se obtiene una vez desde Fecha desde y una
    // hora estable por posición. No forma parte de la semilla ni se muestra.
    creadoEn: fechaCreacionSimulada(archivo.desde, indice),
  }));

const fechaCreacionSimulada = (fecha: string, indice: number): number => {
  const [dia, mes, anio] = fecha.split('/').map(Number);
  if (!dia || !mes || !anio) return indice;
  return Date.UTC(anio, mes - 1, dia, 8, 0, indice);
};

/** Borrador de compatibilidad para la primera renderización antes de iniciar un alta. */
export const crearBorradorInicial = (): Archivo => {
  const archivo = materializarDatosBase().find((item) => item.id === 101);
  if (!archivo) throw new Error('No se encontró el borrador BASE de compatibilidad.');
  return archivo;
};
