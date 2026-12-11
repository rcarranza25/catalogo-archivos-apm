import type { OpcionCatalogo } from './apm-data.types';

const opciones = (valores: readonly string[]): readonly OpcionCatalogo[] =>
  valores.map((value) => ({ value, label: value }));

export const TIPOS_ESTRUCTURA = opciones([
  '1 - APM de Gastos',
  '2 - Anexo',
  '3 - Pie de Página',
]);
export const TIPOS_CONTROL = opciones(['Techo', 'Piso']);
export const TIPOS_DATO = opciones(['Texto', 'Numérico', 'Monto', 'Fecha']);
export const DESTINOS_ATRIBUTO = opciones(['1 - Cabecera', '2 - Detalle JSON']);
export const CLASIFICADORES = opciones([
  '1 - Institucional',
  '4 - Objeto del gasto',
  '5 - Fuente de financiamiento',
  '6 - Categoría del gasto',
]);
export const CATALOGOS_RELACIONALES: readonly OpcionCatalogo[] = [
  { value: '14 - Ingresos por Fuente', label: '14 - Ingresos por fuente' },
  { value: '15 - Objeto del Gasto por Fuente', label: '15 - Objeto del gasto por fuente' },
];
export const OPERADORES_REGLA = opciones([
  '3 - Igual (=)',
  '4 - Mayor o igual (>=)',
  '5 - Menor o igual (<=)',
]);
export const NIVELES_AGREGACION = opciones(['Pliego', 'Unidad Ejecutora']);
export const COLUMNAS_PLANTILLA = [
  'PLIEGO',
  'UNIDAD_EJECUTORA',
  'FUENTE',
  'CATEGORIA_GASTO',
  'OBJETO_GASTO',
  'ANO_1',
  'ANO_2',
  'ANO_3',
];
export const DERIVADOS = [
  { value: 'CATALOGO PADRE', label: 'Catálogo padre' },
  { value: 'CORTE NIVEL', label: 'Corte de nivel' },
] as const satisfies readonly OpcionCatalogo[];
export const NIVELES_POR_CLASIFICADOR: Readonly<Record<string, readonly OpcionCatalogo[]>> = {
  '1 - Institucional': [],
  '4 - Objeto del gasto': opciones([
    '1 - Genérica',
    '2 - Subgenérica',
    '3 - Subgenérica det',
    '4 - Específica',
  ]),
  '5 - Fuente de financiamiento': opciones(['1 - Fuente', '2 - Subfuente']),
  '6 - Categoría del gasto': opciones(['1 - Categoría']),
};
