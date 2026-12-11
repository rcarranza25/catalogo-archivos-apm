import type { Archivo, ReferenciaCruzada, Regla } from './apm-data.types';
import { DOCUMENTOS_MODELO, materializarAtributosModelo, materializarFirmantesModelo, MODELOS_CONFIGURACION } from './apm-models';

type ModeloId = 'M01' | 'M02' | 'M03' | 'M04' | 'M05' | 'M06';
type DefinicionHistorica = Readonly<{
  id: number; anio: '2025' | '2026'; codigo: string; nombre: string; modelo: ModeloId;
  desde: string; tipoAsignacion?: 'Techo' | 'Piso'; orden?: string; prefijo: string; modificablePorPliego: boolean;
}>;

const definiciones: readonly DefinicionHistorica[] = [
  { id: 201, anio: '2025', codigo: '1', nombre: 'Asignación por unidad ejecutora y subgenérica de gasto', modelo: 'M02', desde: '05/07/2024', tipoAsignacion: 'Techo', orden: '1', prefijo: 'ANX1', modificablePorPliego: true },
  { id: 202, anio: '2025', codigo: '2', nombre: 'Asignación por pliego y fuente de financiamiento', modelo: 'M03', desde: '10/08/2024', tipoAsignacion: 'Techo', orden: '2', prefijo: 'ANX2', modificablePorPliego: true },
  { id: 203, anio: '2025', codigo: '3', nombre: 'Asignación por unidad ejecutora y genérica de gasto', modelo: 'M06', desde: '21/09/2024', tipoAsignacion: 'Techo', orden: '3', prefijo: 'ANX3', modificablePorPliego: true },
  { id: 204, anio: '2025', codigo: '4', nombre: 'Pie de Página', modelo: 'M05', desde: '12/07/2024', prefijo: 'PIEP', modificablePorPliego: false },
  { id: 205, anio: '2025', codigo: '5', nombre: 'Asignación presupuestaria multianual de gastos', modelo: 'M01', desde: '04/07/2024', tipoAsignacion: 'Techo', prefijo: 'GAST', modificablePorPliego: true },
  { id: 11, anio: '2026', codigo: '1', nombre: 'Asignación presupuestaria por unidad ejecutora y subgenérica de gasto', modelo: 'M02', desde: '05/07/2025', tipoAsignacion: 'Techo', orden: '2', prefijo: 'ANX11', modificablePorPliego: true },
  { id: 12, anio: '2026', codigo: '2', nombre: 'Asignación presupuestaria por pliego y fuente de financiamiento', modelo: 'M03', desde: '10/08/2025', tipoAsignacion: 'Techo', orden: '1', prefijo: 'ANX12', modificablePorPliego: true },
  { id: 13, anio: '2026', codigo: '3', nombre: 'Asignación presupuestaria por unidad ejecutora y específica de gasto', modelo: 'M04', desde: '21/09/2025', tipoAsignacion: 'Piso', orden: '3', prefijo: 'ANX3', modificablePorPliego: true },
  { id: 14, anio: '2026', codigo: '14', nombre: 'Asignación presupuestaria multianual de gastos', modelo: 'M01', desde: '04/07/2025', tipoAsignacion: 'Techo', prefijo: 'GAST', modificablePorPliego: true },
  { id: 15, anio: '2026', codigo: '15', nombre: 'Pie de Página', modelo: 'M05', desde: '04/07/2025', prefijo: 'PIEP', modificablePorPliego: false },
];

const padrePorAnio: Readonly<Record<'2025' | '2026', number>> = { '2025': 205, '2026': 14 };
const anexoM02PorAnio: Readonly<Record<'2025' | '2026', number>> = { '2025': 201, '2026': 11 };

const reglasPara = (definicion: DefinicionHistorica): Regla[] => {
  const padre = String(padrePorAnio[definicion.anio]);
  if (definicion.modelo === 'M02') return [{ id: 1, codigo: 1, archivoPadre: padre, nivelAgregacion: 'Pliego', operador: '5 - Menor o igual (<=)', atributosComunes: ['PLIEGO', 'FUENTE', 'CATEGORIA_GASTO'], montosARevisar: ['ASIGNACION'] }];
  if (definicion.modelo === 'M03') return [{ id: 1, codigo: 1, archivoPadre: padre, nivelAgregacion: 'Pliego', operador: '5 - Menor o igual (<=)', atributosComunes: ['PLIEGO', 'FUENTE'], montosARevisar: ['ASIGNACION'] }];
  if (definicion.modelo === 'M06') return [{ id: 1, codigo: 1, archivoPadre: padre, nivelAgregacion: 'Pliego', operador: '5 - Menor o igual (<=)', atributosComunes: ['PLIEGO', 'FUENTE', 'CATEGORIA_GASTO', 'OBJETO_GASTO'], montosARevisar: ['ASIGNACION'] }];
  if (definicion.modelo === 'M04') return [{ id: 1, codigo: 1, archivoPadre: String(anexoM02PorAnio[definicion.anio]), nivelAgregacion: 'Unidad Ejecutora', operador: '3 - Igual (=)', atributosComunes: ['PLIEGO', 'UNIDAD_EJECUTORA', 'FUENTE', 'CATEGORIA_GASTO', 'GENERICA', 'SUBGENERICA'], montosARevisar: ['ASIGNACION'] }];
  return [];
};

const referenciasPara = (modelo: ModeloId): ReferenciaCruzada[] => {
  const atributos = modelo === 'M01' ? ['PLIEGO', 'FUENTE', 'OBJETO_GASTO'] : ['UNIDAD_EJECUTORA', 'FUENTE', 'OBJETO_GASTO'];
  return ['M01', 'M02', 'M04', 'M06'].includes(modelo)
    ? [{ id: 1, codigo: 1, catalogoRelacional: '15 - Objeto del Gasto por Fuente', atributosComunes: atributos }]
    : [];
};

const documentoPorModelo = (modeloId: ModeloId) => {
  const documento = DOCUMENTOS_MODELO.find((item) => item.modeloId === modeloId);
  if (!documento) throw new Error(`Documento de modelo no encontrado: ${modeloId}`);
  return documento.plantilla;
};

export const ESTRUCTURAS_HISTORICAS_BASE: readonly Archivo[] = definiciones.map((definicion) => {
  const modelo = MODELOS_CONFIGURACION.find((item) => item.id === definicion.modelo);
  if (!modelo) throw new Error(`Modelo no encontrado: ${definicion.modelo}`);
  return {
    id: definicion.id, anio: definicion.anio, codigo: definicion.codigo, nombre: definicion.nombre, tipo: modelo.tipo,
    plantilla: documentoPorModelo(definicion.modelo), estado: 'Activo', desde: definicion.desde, hasta: '',
    atributos: materializarAtributosModelo(definicion.modelo), reglas: reglasPara(definicion), referencias: referenciasPara(definicion.modelo),
    firmantes: materializarFirmantesModelo(definicion.modelo), tipoAsignacion: definicion.tipoAsignacion, orden: definicion.orden,
    prefijo: definicion.prefijo, modificablePorPliego: definicion.modificablePorPliego,
  };
});
