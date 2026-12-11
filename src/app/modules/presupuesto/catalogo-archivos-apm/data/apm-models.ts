import type { Atributo, DocumentoModelo, Firmante, ModeloConfiguracion } from './apm-data.types';

type AtributoModelo = Omit<Atributo, 'id' | 'codigo' | 'orden'>;
const atributo = (valor: AtributoModelo): AtributoModelo => valor;

/** Banco técnico reutilizable. ASIGNACION se conserva sin tilde como identificador interno. */
export const BANCO_ATRIBUTOS = {
  A01: atributo({ nombre: 'PLIEGO', columnas: ['PLIEGO'], destino: '1 - Cabecera', tipoDato: 'Texto', clasificador: '1 - Institucional', nivelMinimo: '', nivelMaximo: '', obligatorio: true, multianual: false, autogenerado: false, derivadoPor: '' }),
  A02: atributo({ nombre: 'PLIEGO', columnas: [], destino: '1 - Cabecera', tipoDato: 'Texto', clasificador: '1 - Institucional', nivelMinimo: '', nivelMaximo: '', obligatorio: true, multianual: false, autogenerado: true, derivadoPor: 'CATALOGO PADRE' }),
  A03: atributo({ nombre: 'UNIDAD_EJECUTORA', columnas: ['UNIDAD_EJECUTORA'], destino: '2 - Detalle JSON', tipoDato: 'Texto', clasificador: '1 - Institucional', nivelMinimo: '', nivelMaximo: '', obligatorio: true, multianual: false, autogenerado: false, derivadoPor: '' }),
  A04: atributo({ nombre: 'FUENTE', columnas: ['FUENTE'], destino: '2 - Detalle JSON', tipoDato: 'Texto', clasificador: '5 - Fuente de financiamiento', nivelMinimo: '1 - Fuente', nivelMaximo: '2 - Subfuente', obligatorio: true, multianual: false, autogenerado: false, derivadoPor: '' }),
  A05: atributo({ nombre: 'CATEGORIA_GASTO', columnas: ['CATEGORIA_GASTO'], destino: '2 - Detalle JSON', tipoDato: 'Texto', clasificador: '6 - Categoría del gasto', nivelMinimo: '1 - Categoría', nivelMaximo: '1 - Categoría', obligatorio: true, multianual: false, autogenerado: false, derivadoPor: '' }),
  A06: atributo({ nombre: 'OBJETO_GASTO', columnas: ['OBJETO_GASTO'], destino: '2 - Detalle JSON', tipoDato: 'Texto', clasificador: '4 - Objeto del gasto', nivelMinimo: '1 - Genérica', nivelMaximo: '1 - Genérica', obligatorio: true, multianual: false, autogenerado: false, derivadoPor: '' }),
  A07: atributo({ nombre: 'OBJETO_GASTO', columnas: ['OBJETO_GASTO'], destino: '2 - Detalle JSON', tipoDato: 'Texto', clasificador: '4 - Objeto del gasto', nivelMinimo: '2 - Subgenérica', nivelMaximo: '2 - Subgenérica', obligatorio: true, multianual: false, autogenerado: false, derivadoPor: '' }),
  A08: atributo({ nombre: 'OBJETO_GASTO', columnas: ['OBJETO_GASTO'], destino: '2 - Detalle JSON', tipoDato: 'Texto', clasificador: '4 - Objeto del gasto', nivelMinimo: '1 - Genérica', nivelMaximo: '4 - Específica', obligatorio: true, multianual: false, autogenerado: false, derivadoPor: '' }),
  A09: atributo({ nombre: 'GENERICA', columnas: [], destino: '2 - Detalle JSON', tipoDato: 'Texto', clasificador: '4 - Objeto del gasto', nivelMinimo: '1 - Genérica', nivelMaximo: '1 - Genérica', obligatorio: true, multianual: false, autogenerado: true, derivadoPor: 'CORTE NIVEL' }),
  A10: atributo({ nombre: 'SUBGENERICA', columnas: [], destino: '2 - Detalle JSON', tipoDato: 'Texto', clasificador: '4 - Objeto del gasto', nivelMinimo: '2 - Subgenérica', nivelMaximo: '2 - Subgenérica', obligatorio: true, multianual: false, autogenerado: true, derivadoPor: 'CORTE NIVEL' }),
  A11: atributo({ nombre: 'SUBGENERICA', columnas: [], destino: '2 - Detalle JSON', tipoDato: 'Texto', clasificador: '4 - Objeto del gasto', nivelMinimo: '2 - Subgenérica', nivelMaximo: '2 - Subgenérica', obligatorio: false, multianual: false, autogenerado: true, derivadoPor: 'CORTE NIVEL' }),
  A12: atributo({ nombre: 'SUBGENERICA_DET', columnas: [], destino: '2 - Detalle JSON', tipoDato: 'Texto', clasificador: '4 - Objeto del gasto', nivelMinimo: '3 - Subgenérica det', nivelMaximo: '3 - Subgenérica det', obligatorio: false, multianual: false, autogenerado: true, derivadoPor: 'CORTE NIVEL' }),
  A13: atributo({ nombre: 'ESPECIFICA', columnas: [], destino: '2 - Detalle JSON', tipoDato: 'Texto', clasificador: '4 - Objeto del gasto', nivelMinimo: '4 - Específica', nivelMaximo: '4 - Específica', obligatorio: false, multianual: false, autogenerado: true, derivadoPor: 'CORTE NIVEL' }),
  A14: atributo({ nombre: 'ASIGNACION', columnas: ['ANO_1', 'ANO_2', 'ANO_3'], destino: '2 - Detalle JSON', tipoDato: 'Monto', clasificador: '', nivelMinimo: '', nivelMaximo: '', obligatorio: true, multianual: true, autogenerado: false, derivadoPor: '' }),
  A15: atributo({ nombre: 'TEXTO_NOTA', columnas: ['TEXTO_NOTA'], destino: '2 - Detalle JSON', tipoDato: 'Texto', clasificador: '', nivelMinimo: '', nivelMaximo: '', obligatorio: true, multianual: false, autogenerado: false, derivadoPor: '' }),
  A16: atributo({ nombre: 'MONTO', columnas: ['MONTO'], destino: '2 - Detalle JSON', tipoDato: 'Monto', clasificador: '', nivelMinimo: '', nivelMaximo: '', obligatorio: false, multianual: false, autogenerado: false, derivadoPor: '' }),
} as const;

export const BANCO_FIRMANTES = [
  'Patricia Mendoza Ruiz', 'Jorge Salazar Torres', 'Carmen Valdivia López', 'Ricardo Fernández Castro',
  'Loli Jhover Chavez', 'Cinthya Bravo', 'Diego Cárdenas Ochoa', 'Laura Dávila Cotrina', 'Sergio Espinoza',
  'Patricia CIME', 'Peggy Alcón', 'Cristina Mendoza', 'María Elena Vargas López', 'Sergio Ramírez Paredes',
] as const;

const FIRMANTES_MODELO: Readonly<Record<string, string>> = {
  F01: 'Patricia Mendoza Ruiz', F02: 'Jorge Salazar Torres', F03: 'Carmen Valdivia López',
  F04: 'Ricardo Fernández Castro', F05: 'María Elena Vargas López', F06: 'Sergio Ramírez Paredes',
};

export const MODELOS_CONFIGURACION: readonly ModeloConfiguracion[] = [
  { id: 'M01', nombre: 'APM de Gastos', tipo: '1 - APM de Gastos', atributos: ['A01', 'A04', 'A05', 'A06', 'A14'], firmantes: ['F01', 'F02', 'F03', 'F04', 'F05', 'F06'] },
  { id: 'M02', nombre: 'Anexo por unidad ejecutora y subgenérica de gasto', tipo: '2 - Anexo', atributos: ['A02', 'A03', 'A04', 'A05', 'A07', 'A09', 'A10', 'A14'], firmantes: ['F01', 'F02', 'F03', 'F04'] },
  { id: 'M03', nombre: 'Anexo por pliego y fuente de financiamiento', tipo: '2 - Anexo', atributos: ['A01', 'A04', 'A14'], firmantes: ['F01', 'F03'] },
  { id: 'M04', nombre: 'Anexo por unidad ejecutora y específica de gasto', tipo: '2 - Anexo', atributos: ['A01', 'A03', 'A04', 'A05', 'A08', 'A09', 'A11', 'A12', 'A13', 'A14'], firmantes: ['F02', 'F04'] },
  { id: 'M05', nombre: 'Pie de Página', tipo: '3 - Pie de Página', atributos: ['A01', 'A15', 'A16'], firmantes: ['F01', 'F04'] },
  { id: 'M06', nombre: 'Anexo por unidad ejecutora y genérica de gasto', tipo: '2 - Anexo', atributos: ['A02', 'A03', 'A04', 'A05', 'A06', 'A14'], firmantes: ['F01', 'F02', 'F03', 'F04'] },
];

export const DOCUMENTOS_MODELO: readonly DocumentoModelo[] = [
  { modeloId: 'M01', plantilla: 'Plantilla_APM_Gastos.xlsx', columnasPlantilla: ['PLIEGO', 'FUENTE', 'CATEGORIA_GASTO', 'OBJETO_GASTO', 'ANO_1', 'ANO_2', 'ANO_3'] },
  { modeloId: 'M02', plantilla: 'Plantilla_Anexo_UE_Subgenerica.xlsx', columnasPlantilla: ['UNIDAD_EJECUTORA', 'FUENTE', 'CATEGORIA_GASTO', 'OBJETO_GASTO', 'ANO_1', 'ANO_2', 'ANO_3'] },
  { modeloId: 'M03', plantilla: 'Plantilla_Anexo_Pliego_Fuente.xlsx', columnasPlantilla: ['PLIEGO', 'FUENTE', 'ANO_1', 'ANO_2', 'ANO_3'] },
  { modeloId: 'M04', plantilla: 'Plantilla_Anexo_UE_Especifica.xlsx', columnasPlantilla: ['PLIEGO', 'UNIDAD_EJECUTORA', 'FUENTE', 'CATEGORIA_GASTO', 'OBJETO_GASTO', 'ANO_1', 'ANO_2', 'ANO_3'] },
  { modeloId: 'M05', plantilla: 'Plantilla_Pie_Pagina.xlsx', columnasPlantilla: ['PLIEGO', 'TEXTO_NOTA', 'MONTO'] },
  { modeloId: 'M06', plantilla: 'Plantilla_Anexo_UE_Generica.xlsx', columnasPlantilla: ['UNIDAD_EJECUTORA', 'FUENTE', 'CATEGORIA_GASTO', 'OBJETO_GASTO', 'ANO_1', 'ANO_2', 'ANO_3'] },
];

export const materializarAtributosModelo = (modeloId: string): Atributo[] => {
  const modelo = MODELOS_CONFIGURACION.find((item) => item.id === modeloId);
  if (!modelo) throw new Error(`Modelo no encontrado: ${modeloId}`);
  return modelo.atributos.map((id, indice) => {
    const base = BANCO_ATRIBUTOS[id as keyof typeof BANCO_ATRIBUTOS];
    return { ...base, id: indice + 1, codigo: indice + 1, orden: String(indice + 1), columnas: [...base.columnas] };
  });
};

export const materializarFirmantesModelo = (modeloId: string): Firmante[] => {
  const modelo = MODELOS_CONFIGURACION.find((item) => item.id === modeloId);
  if (!modelo) throw new Error(`Modelo no encontrado: ${modeloId}`);
  return modelo.firmantes.map((id, indice) => ({ id: indice + 1, codigo: indice + 1, firmante: FIRMANTES_MODELO[id], orden: modeloId === 'M05' ? '' : String(indice + 1), documentoFirmado: false }));
};
