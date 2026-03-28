import { InputConfigCabComercial } from "@comercial/shared/ui/cabecera-documento-comercial/utils/configuracion-comercial"
import { InputConfigDocumentosCabComercial } from "@comercial/shared/ui/cabecera-documento-comercial/utils/input-config-documentos-cab-comercial"

export const inputsGuiaRemisionHeader: InputConfigDocumentosCabComercial[] = [
  { key: 'femisi', orden: 1, column: 3 },
  { key: 'tipcam', orden: 2, column: 3 },
  { key: 'igv', orden: 3, column: 3 },
  { key: 'incigv', orden: 4, column: 3 },
  { key: 'docpadre', orden: 5, column: 3, aux: 'validation' },
  { key: 'correlativo', orden: 6, column: 3 }
]

export const inputsGuiaRemisionNotAuxFirst: InputConfigDocumentosCabComercial[] = [
  { key: 'motivo', orden: 1, column: 1 },
  { key: 'serie', orden: 2, column: 1 },
  { key: 'cliente', orden: 3, column: 1 },
  { key: 'dident', orden: 4, column: 1, aux: 'fecoc' },
  { key: 'razonc', orden: 5, column: 1 },
  { key: 'direc', orden: 6, column: 1 },
  { key: 'trans1', orden: 7, column: 1, aux: 'button' },
  { key: 'trans2', orden: 8, column: 1 },
  { key: 'vehiculo', orden: 9, column: 1 },
  { key: 'partida', orden: 10, column: 1 },
]

export const inputsGuiaRemisionWithAuxFirst: InputConfigDocumentosCabComercial[] = [
  { key: 'motivo', orden: 1, column: 1 },
  { key: 'serie', orden: 2, column: 1, aux: 'numero' },
  { key: 'cliente', orden: 3, column: 1 },
  { key: 'dident', orden: 4, column: 1, aux: 'fecoc' },
  { key: 'razonc', orden: 5, column: 1 },
  { key: 'direc', orden: 6, column: 1 },
  { key: 'trans1', orden: 7, column: 1, aux: 'button' },
  { key: 'trans2', orden: 8, column: 1 },
  { key: 'vehiculo', orden: 9, column: 1 },
  { key: 'partida', orden: 10, column: 1 },
]

export const inputsGuiaRemisionLast: InputConfigDocumentosCabComercial[] = [
  { key: 'moneda', orden: 2, column: 2, aux: 'fentreg' },
  { key: 'refere', orden: 3, column: 2 },
  { key: 'enviar', orden: 4, column: 2 },
  { key: 'almdestino', orden: 4, column: 2 },
  { key: 'vendedor', orden: 5, column: 2 },
  { key: 'condipag', orden: 6, column: 2 },
  { key: 'observ', orden: 7, column: 2 },
  { key: 'comentario', orden: 8, column: 2 }
]

export const inputsGuiaRemisionIngresoHeader: InputConfigDocumentosCabComercial[] = [
  { key: 'femisi', orden: 1, column: 3 },
  { key: 'tipcam', orden: 2, column: 3 },
  { key: 'igv', orden: 3, column: 3 },
  { key: 'incigv', orden: 4, column: 3 },
  { key: 'docpadre', orden: 5, column: 3 },
  { key: 'correlativo', orden: 6, column: 3 }
]
export const inputsGuiaRemisionIngresoFirst: InputConfigDocumentosCabComercial[] = [
  { key: 'motivo', orden: 1, column: 1 },
  { key: 'serie', orden: 2, column: 1 },
  { key: 'cliente', orden: 3, column: 1 },
  { key: 'dident', orden: 4, column: 1, aux: 'fecoc' },
  { key: 'razonc', orden: 5, column: 1 },
  { key: 'direc', orden: 6, column: 1 },
  { key: 'trans1', orden: 7, column: 1, aux: 'button' },
  { key: 'trans2', orden: 8, column: 1 },
  { key: 'vehiculo', orden: 9, column: 1 },
  { key: 'partida', orden: 10, column: 1, label: 'Punto de llegada' },
]
export const inputsGuiaRemisionIngresoLast: InputConfigDocumentosCabComercial[] = [
  { key: 'moneda', orden: 1, column: 2, aux: 'fentreg' },
  { key: 'refere', orden: 2, column: 2 },
  { key: 'enviar', orden: 3, column: 2, aux: 'direc', label: 'Punto de partida'},
  { key: 'almdestino', orden: 4, column: 2 },
  { key: 'vendedor', orden: 5, column: 2 },
  { key: 'condipag', orden: 6, column: 2 },
  { key: 'observ', orden: 7, column: 2 },
  { key: 'comentario', orden: 8, column: 2 }
]

export const FORMULARIO_GUIA_REMISION: InputConfigCabComercial = { 'first': inputsGuiaRemisionNotAuxFirst, 'last': inputsGuiaRemisionLast, 'head': inputsGuiaRemisionHeader }

export const FORMULARIO_GUIA_REMISION_EXTEMPORANEO: InputConfigCabComercial = { 'first': inputsGuiaRemisionWithAuxFirst, 'last': inputsGuiaRemisionLast, 'head': inputsGuiaRemisionHeader }

export const FORMULARIO_GUIA_REMISION_INGRESO: InputConfigCabComercial = { 'first': inputsGuiaRemisionIngresoFirst, 'last': inputsGuiaRemisionIngresoLast, 'head': inputsGuiaRemisionIngresoHeader }