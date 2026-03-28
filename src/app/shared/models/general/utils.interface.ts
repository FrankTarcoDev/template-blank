export interface Meses {
  id: number
  nombre: string
}

export interface DH {
  cod: string
  descri: string
}

export interface Filtro {
  libro: number
  periodo: number
  fechaDesde: Date
  fechaHasta: Date
  mes: number
  asiento: number
}

export interface Origen {
  id: number
  nombre: string
  selected?: boolean
}

export interface ConsultaPlanilla {
  libro?: string;
  periodo?: number;
  mes?: number;
  secuencia?: number
}

export interface FiltroReportes {
  cajaori?: number
  libro?: string
  periodo?: number
  mes?: number
  tipoArchivo?: string
}

export interface FlujoCajaOperacion {
  concepto: string;
  operacion: string;
  importe: string;
  moneda: string;
  importeMN: string;
  importeME: string
}

export interface AccionTable {
  label?: string
  icon?: string
  accionType?: string
  class?: string
}

export interface VariablePlus {
  key?: string
  pipe?: string
  cssClass?: string
}

export interface ItemMenuPage {
  nombre?: string
  ruta?: string
}

export interface ConfigRoutes {
  TITLE: string
  ACCESS: number
  PATH_MODULE?: string
  SUBPATH_MODULE?:string;
  ROUTE?: string
  DESCRI?: string
}

export interface ConfigPath {
  TITLE: string
  METHOD: string
  PATH: string
  SERVICE: string
}