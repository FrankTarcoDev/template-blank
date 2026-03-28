export const SITUACIONES = {
  "LIBRE": 0,
  "EN_PROCESO":1,
  "CONTABILIZADO":2,
  "ANULADO":9
}

export const ESTADOS_CAJA = {
  "EN_SOLICITUD":'B',
  "PAGADO": 'C',
  "EN_RENDICION": 'A',
  "APROBADO":'S',
  "DESAPROBADO":'N',
  "CONTABILIZADO":'F'
  
} as const

// ESTADOS RENDICION
export const ESTADOS_RENDICION = {
  "EN_PROCESO": 'A',
  "LIBRE": 'L',
  "EN_REGISTRO": 'R',
  "POR_CONTABILIZAR_COMPRAS": 'C',
  "POR_APROBAR": 'N',
  "POR_CONTABILIZAR_RENDICION": 'S',
  "CONTABILIZADO": 'F'
} as const

export type EstadoCajaKey = keyof typeof ESTADOS_CAJA
export type EstadoCajaValue = typeof ESTADOS_CAJA[EstadoCajaKey]

export const ESTADO_CAJA_LABEL = Object.fromEntries(
  Object.entries(ESTADOS_CAJA).map(([k, v]) => [v, k])
) as Record<EstadoCajaValue, EstadoCajaKey>;


export type EstadoRendicionKey = keyof typeof ESTADOS_RENDICION
export type EstadoRendicionValue = typeof ESTADOS_RENDICION[EstadoRendicionKey]

export const ESTADO_RENDICION_LABEL = Object.fromEntries(
  Object.entries(ESTADOS_RENDICION).map(([k, v]) => [v, k])
) as Record<EstadoRendicionValue, EstadoRendicionKey>;
  

export const MAPSITUACIONES = {
  [SITUACIONES.LIBRE]: 'Libre',
  [SITUACIONES.EN_PROCESO]: 'En Proceso',
  [SITUACIONES.CONTABILIZADO]: 'Contabilizado',
  [SITUACIONES.ANULADO]: 'Anulado'
}

export const MAPBGSITUACIONES = {
  [SITUACIONES.LIBRE]: 'bg-secondary',
  [SITUACIONES.EN_PROCESO]: 'bg-secondary',
  [SITUACIONES.CONTABILIZADO]: 'bg-success',
  [SITUACIONES.ANULADO]: 'bg-danger'
}

export const PERMITE_MODIFICAR_CONTABILIDAD = [SITUACIONES.LIBRE, SITUACIONES.EN_PROCESO]
export const PERMITE_APROBAR_CAJA_CHICA = new Set([
  ESTADOS_CAJA.APROBADO,
  ESTADOS_CAJA.DESAPROBADO
]);


// MAP MONEDA
export const MONEDAMAP = {
  'PEN': 'Soles',
  'USD': 'Dólares',
  'EUR': 'Euros'
} as const

export const SIMBOLO_MONEDA = {
  [MONEDAMAP.PEN]: 'S/',
  [MONEDAMAP.USD]: 'US$',
  [MONEDAMAP.EUR]: '€'
}

export type MonedaCodigo = keyof typeof MONEDAMAP
export type MonedaNombre = typeof MONEDAMAP[MonedaCodigo]

export const MONEDA: Record<MonedaNombre, MonedaCodigo> =
  Object.fromEntries(
    Object.entries(MONEDAMAP).map(([k, v]) => [v, k])
  ) as Record<MonedaNombre, MonedaCodigo>