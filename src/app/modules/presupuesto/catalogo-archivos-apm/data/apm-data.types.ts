/** Tipos propios de los datos mock del configurador de Estructuras de la APM. */
export type Estado = 'Activo' | 'Inactivo';

export type Regla = {
  id: number;
  operador: string;
  codigo?: number;
  archivoPadre?: string;
  nivelAgregacion?: string;
  atributosComunes?: string[];
  montosARevisar?: string[];
  /** Compatibilidad con registros históricos de la maqueta. */
  origen?: string;
  nivel?: string;
  valor?: string;
};

export type Atributo = {
  id: number;
  codigo: number;
  orden: string;
  columnas: string[];
  nombre: string;
  destino: string;
  tipoDato: string;
  clasificador: string;
  nivelMinimo: string;
  nivelMaximo: string;
  obligatorio: boolean;
  multianual: boolean;
  autogenerado: boolean;
  derivadoPor: string;
};

export type Firmante = {
  id: number;
  codigo: number;
  firmante: string;
  orden: string;
  documentoFirmado: boolean;
};

export type ReferenciaCruzada = {
  id: number;
  codigo: number;
  catalogoRelacional: string;
  atributosComunes: string[];
};

export type SeccionDetalleArchivo = 'atributos' | 'reglas' | 'referencias' | 'firmantes';

export type Archivo = {
  id: number;
  anio: string;
  codigo: string;
  nombre: string;
  tipo: string;
  plantilla: string;
  estado: Estado;
  desde: string;
  hasta: string;
  atributos: (string | Atributo)[];
  reglas: Regla[];
  referencias: (string | ReferenciaCruzada)[];
  firmantes: (string | Firmante)[];
  tipoAsignacion?: string;
  prefijo?: string;
  reporte?: string;
  orden?: string;
  modificablePorPliego: boolean;
  /** Marca de creación generada para las estructuras registradas durante la sesión del demo. */
  creadoEn?: number;
};

export type OpcionCatalogo = Readonly<{ value: string; label: string }>;

/** Metadata preparada para el Bloque 3; no representa aún un archivo físico. */
export type DocumentoModelo = Readonly<{
  modeloId: string;
  plantilla: string;
  reporte?: string;
  columnasPlantilla: readonly string[];
}>;

export type ModeloConfiguracion = Readonly<{
  id: string;
  nombre: string;
  tipo: string;
  atributos: readonly string[];
  firmantes: readonly string[];
}>;
