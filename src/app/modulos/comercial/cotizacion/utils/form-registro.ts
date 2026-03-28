import { InputConfigCabComercial } from "@comercial/shared/ui/cabecera-documento-comercial/utils/configuracion-comercial"
import { InputConfigDocumentosCabComercial } from "@comercial/shared/ui/cabecera-documento-comercial/utils/input-config-documentos-cab-comercial"

export const inputsCotizacionHeader: InputConfigDocumentosCabComercial[] = [
  { key: 'femisi', orden: 1, column: 3 },
  { key: 'tipcam', orden: 2, column: 3 },
  { key: 'igv', orden: 3, column: 3 },
  { key: 'incigv', orden: 4, column: 3 }
]

export const inputsCotizacionFirst: InputConfigDocumentosCabComercial[] = [
  { key: 'motivo', orden: 1, column: 1 },
  { key: 'serie', orden: 2, column: 1 },
  { key: 'cliente', orden: 3, column: 1 },
  { key: 'dident', orden: 4, column: 1, aux: 'telef' },
  { key: 'razonc', orden: 5, column: 1 },
  { key: 'direc', orden: 6, column: 1 },
  { key: 'trans1', orden: 7, column: 1 },
  { key: 'trans2', orden: 8, column: 1 },
  { key: 'pentre', orden: 9, column: 1 },
  { key: 'contac', orden: 10, column: 1 },
  { key: 'email', orden: 11, column: 1 },
  { key: 'validez', orden: 12, column: 1 }
]

export const inputsCotizacionLast: InputConfigDocumentosCabComercial[] = [
  { key: 'moneda', orden: 1, column: 2 },
  { key: 'refere', orden: 2, column: 2 },
  { key: 'vendedor', orden: 3, column: 2 },
  { key: 'condipag', orden: 3, column: 2 },
  { key: 'enviar', orden: 4, column: 2 },
  { key: 'observ', orden: 5, column: 2 },
  { key: 'comentario', orden: 6, column: 2 }
]

export const FORMULARIO_COTIZACION: InputConfigCabComercial = { 'first': inputsCotizacionFirst, 'last': inputsCotizacionLast, 'head': inputsCotizacionHeader }