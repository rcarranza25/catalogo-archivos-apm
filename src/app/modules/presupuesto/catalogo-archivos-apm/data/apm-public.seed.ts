import type { Archivo } from './apm-data.types';

/** Semilla pública: sólo las tres estructuras BASE vigentes de 2027. */
export const BASE_PUBLICA_SEED: readonly Archivo[] = [
  {
    id: 101, anio: '2027', codigo: '1', nombre: 'Asignación presupuestaria por unidad ejecutora y subgenérica de gasto',
    tipo: '2 - Anexo', plantilla: 'Plantilla_Anexo_1.xlsx', estado: 'Activo', desde: '05/07/2026', hasta: '',
    atributos: [
      { id: 1, codigo: 1, orden: '1', columnas: [], nombre: 'PLIEGO', destino: '1 - Cabecera', tipoDato: 'Texto', clasificador: '1 - Institucional', nivelMinimo: '', nivelMaximo: '', obligatorio: true, multianual: false, autogenerado: true, derivadoPor: 'CATALOGO PADRE' },
      { id: 2, codigo: 2, orden: '2', columnas: ['UNIDAD_EJECUTORA'], nombre: 'UNIDAD_EJECUTORA', destino: '2 - Detalle JSON', tipoDato: 'Texto', clasificador: '1 - Institucional', nivelMinimo: '', nivelMaximo: '', obligatorio: true, multianual: false, autogenerado: false, derivadoPor: '' },
      { id: 3, codigo: 3, orden: '3', columnas: ['FUENTE'], nombre: 'FUENTE', destino: '2 - Detalle JSON', tipoDato: 'Texto', clasificador: '5 - Fuente de financiamiento', nivelMinimo: '1 - Fuente', nivelMaximo: '2 - Subfuente', obligatorio: true, multianual: false, autogenerado: false, derivadoPor: '' },
      { id: 4, codigo: 4, orden: '4', columnas: ['CATEGORIA_GASTO'], nombre: 'CATEGORIA_GASTO', destino: '2 - Detalle JSON', tipoDato: 'Texto', clasificador: '6 - Categoría del gasto', nivelMinimo: '1 - Categoría', nivelMaximo: '1 - Categoría', obligatorio: true, multianual: false, autogenerado: false, derivadoPor: '' },
      { id: 5, codigo: 5, orden: '5', columnas: ['OBJETO_GASTO'], nombre: 'OBJETO_GASTO', destino: '2 - Detalle JSON', tipoDato: 'Texto', clasificador: '4 - Objeto del gasto', nivelMinimo: '2 - Subgenérica', nivelMaximo: '2 - Subgenérica', obligatorio: true, multianual: false, autogenerado: false, derivadoPor: '' },
      { id: 6, codigo: 6, orden: '6', columnas: [], nombre: 'GENERICA', destino: '2 - Detalle JSON', tipoDato: 'Texto', clasificador: '4 - Objeto del gasto', nivelMinimo: '1 - Genérica', nivelMaximo: '1 - Genérica', obligatorio: true, multianual: false, autogenerado: true, derivadoPor: 'CORTE NIVEL' },
      { id: 7, codigo: 7, orden: '7', columnas: [], nombre: 'SUBGENERICA', destino: '2 - Detalle JSON', tipoDato: 'Texto', clasificador: '4 - Objeto del gasto', nivelMinimo: '2 - Subgenérica', nivelMaximo: '2 - Subgenérica', obligatorio: true, multianual: false, autogenerado: true, derivadoPor: 'CORTE NIVEL' },
      { id: 8, codigo: 8, orden: '8', columnas: ['ANO_1', 'ANO_2', 'ANO_3'], nombre: 'ASIGNACION', destino: '2 - Detalle JSON', tipoDato: 'Monto', clasificador: '', nivelMinimo: '', nivelMaximo: '', obligatorio: true, multianual: true, autogenerado: false, derivadoPor: '' },
    ],
    reglas: [], referencias: [], firmantes: ['Responsable de presupuesto'], tipoAsignacion: 'Techo', orden: '1', prefijo: 'ANX1', modificablePorPliego: true,
  },
  {
    id: 103, anio: '2027', codigo: '2', nombre: 'APM Gastos', tipo: '1 - APM de Gastos', plantilla: 'APM de Gastos.xlsx', estado: 'Activo', desde: '10/08/2026', hasta: '',
    atributos: [
      { id: 1, codigo: 1, orden: '1', columnas: ['PLIEGO'], nombre: 'PLIEGO', destino: '1 - Cabecera', tipoDato: 'Texto', clasificador: '1 - Institucional', nivelMinimo: '', nivelMaximo: '', obligatorio: true, multianual: false, autogenerado: false, derivadoPor: '' },
      { id: 2, codigo: 2, orden: '2', columnas: ['FUENTE'], nombre: 'FUENTE', destino: '2 - Detalle JSON', tipoDato: 'Texto', clasificador: '5 - Fuente de financiamiento', nivelMinimo: '1 - Fuente', nivelMaximo: '2 - Subfuente', obligatorio: true, multianual: false, autogenerado: false, derivadoPor: '' },
      { id: 3, codigo: 3, orden: '3', columnas: ['CATEGORIA_GASTO'], nombre: 'CATEGORIA_GASTO', destino: '2 - Detalle JSON', tipoDato: 'Texto', clasificador: '6 - Categoría del gasto', nivelMinimo: '1 - Categoría', nivelMaximo: '1 - Categoría', obligatorio: true, multianual: false, autogenerado: false, derivadoPor: '' },
      { id: 4, codigo: 4, orden: '4', columnas: ['ANO_1', 'ANO_2', 'ANO_3'], nombre: 'ASIGNACION', destino: '2 - Detalle JSON', tipoDato: 'Monto', clasificador: '', nivelMinimo: '', nivelMaximo: '', obligatorio: true, multianual: true, autogenerado: false, derivadoPor: '' },
    ],
    reglas: [
      { id: 1, codigo: 1, archivoPadre: '101', nivelAgregacion: 'Pliego', operador: '3 - Igual (=)', atributosComunes: ['PLIEGO'], montosARevisar: ['ASIGNACION'] },
      { id: 2, codigo: 2, archivoPadre: '101', nivelAgregacion: 'Unidad Ejecutora', operador: '4 - Mayor o igual (>=)', atributosComunes: ['FUENTE', 'CATEGORIA_GASTO'], montosARevisar: ['ASIGNACION'] },
    ],
    referencias: [
      { id: 1, codigo: 1, catalogoRelacional: '14 - Ingresos por Fuente', atributosComunes: ['FUENTE'] },
      { id: 2, codigo: 2, catalogoRelacional: '15 - Objeto del Gasto por Fuente', atributosComunes: ['CATEGORIA_GASTO'] },
    ],
    firmantes: [
      { id: 1, codigo: 1, firmante: 'Loli Jhover Chavez', orden: '1', documentoFirmado: true },
      { id: 2, codigo: 2, firmante: 'Cinthya Bravo', orden: '2', documentoFirmado: false },
      { id: 3, codigo: 3, firmante: 'Diego Cárdenas Ochoa', orden: '3', documentoFirmado: true },
      { id: 4, codigo: 4, firmante: 'Laura Dávila Cotrina', orden: '4', documentoFirmado: false },
    ],
    tipoAsignacion: 'Techo', prefijo: 'APMG', modificablePorPliego: true,
  },
  {
    id: 104, anio: '2027', codigo: '3', nombre: 'Pie de página', tipo: '3 - Pie de Página', plantilla: 'Pie de Página.xlsx', estado: 'Activo', desde: '21/09/2026', hasta: '',
    atributos: [], reglas: [], referencias: [], firmantes: [], modificablePorPliego: false,
  },
];
