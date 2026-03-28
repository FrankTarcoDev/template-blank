import { environment } from "@environment/environment"

export enum NombresModulos {
  SOPORTE = 'SOPORTE',
  CONFIGURACION = 'CONFIGURACION',
  PLANILLA = 'PLANILLA',
  PUNTO_VENTA = 'PUNTO_VENTA',
  ACTIVOS_FIJOS = 'ACTIVOS_FIJOS',
  PRODUCCION = 'PRODUCCION',
  HERRAMIENTAS = 'HERRAMIENTAS',
  DECLARACIONES_TRIBUTOS = 'DECLARACIONES_TRIBUTOS',
  RENDICIONES = 'RENDICIONES',
}

export interface ModuloRoutes {
  prod: string
  test: string
}

export const KEYMODULO = {
  0: [NombresModulos.SOPORTE],
  1: [NombresModulos.CONFIGURACION],
  8: [NombresModulos.PLANILLA],
  13: [NombresModulos.PUNTO_VENTA],
  14: [NombresModulos.ACTIVOS_FIJOS],
  15: [NombresModulos.PRODUCCION],
  23: [NombresModulos.HERRAMIENTAS],
  30: [NombresModulos.DECLARACIONES_TRIBUTOS],
  35: [NombresModulos.RENDICIONES]
}

export const MODULOS: Record<NombresModulos, number> = {
  [NombresModulos.SOPORTE]: 0,
  [NombresModulos.CONFIGURACION]: 1,
  [NombresModulos.PLANILLA]: 8,
  [NombresModulos.PUNTO_VENTA]: 13,
  [NombresModulos.ACTIVOS_FIJOS]: 14,
  [NombresModulos.PRODUCCION]: 15,
  [NombresModulos.HERRAMIENTAS]: 23,
  [NombresModulos.DECLARACIONES_TRIBUTOS]: 30,
  [NombresModulos.RENDICIONES]: 35
}


export const MODULOS_ROUTES: Record<NombresModulos, string> = {
  [NombresModulos.CONFIGURACION]: environment.TSI_CONFIGURACION,
  [NombresModulos.SOPORTE]: environment.TSI_SOPORTE,
  [NombresModulos.PLANILLA]: environment.TSI_PLANILLA,
  [NombresModulos.PUNTO_VENTA]: environment.TSI_PUNTO_VENTA,
  [NombresModulos.ACTIVOS_FIJOS]: environment.TSI_ACTIVOS,
  [NombresModulos.PRODUCCION]: environment.TSI_PROD,
  [NombresModulos.HERRAMIENTAS]: environment.TSI_HERRAMIENTAS,
  [NombresModulos.DECLARACIONES_TRIBUTOS]: environment.TSI_DECLARACIONES_TRIBUTOS,
  [NombresModulos.RENDICIONES]: environment.TSI_RENDICIONES
} as const