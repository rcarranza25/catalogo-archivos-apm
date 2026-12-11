import type { Archivo } from './apm-data.types';
import { ESTRUCTURAS_HISTORICAS_BASE } from './apm-historical.seed';
import { BASE_PUBLICA_SEED } from './apm-public.seed';

/** Inventario inmutable del demo: diez históricos materializados y tres registros 2027 preservados. */
const seed: Archivo[] = [
  ...ESTRUCTURAS_HISTORICAS_BASE,
  ...BASE_PUBLICA_SEED,
];

const congelarProfundo = <T>(valor: T): T => {
  if (valor && typeof valor === 'object' && !Object.isFrozen(valor)) {
    Object.freeze(valor);
    for (const hijo of Object.values(valor as Record<string, unknown>)) congelarProfundo(hijo);
  }
  return valor;
};

/** Semilla inmutable. Nunca se entrega directamente a la interfaz. */
export const BASE_SEED: readonly Archivo[] = congelarProfundo(seed);
