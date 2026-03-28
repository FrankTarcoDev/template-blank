import { InputConfigCabComercial } from "@comercial/shared/ui/cabecera-documento-comercial/utils/configuracion-comercial"
import { InputConfigDocumentosCabComercial } from "@comercial/shared/ui/cabecera-documento-comercial/utils/input-config-documentos-cab-comercial"

export const inputsComprobantePercepcionHeader: InputConfigDocumentosCabComercial[] = [
  { key: 'femisi', orden: 1, column: 3 },
  { key: 'tipcam', orden: 2, column: 3 }
]

export const inputsComprobantePercepcionFirst: InputConfigDocumentosCabComercial[] = [
  { key: 'serie', orden: 1, column: 1 },
  { key: 'cliente', orden: 2, column: 1 },
  { key: 'dident', orden: 3, column: 1, aux: 'tdocume' },
  { key: 'razonc', orden: 4, column: 1 },
  { key: 'direc', orden: 5, column: 1 },
  { key: 'cobrador', orden: 6, column: 1 }
]

export const inputsComprobantePercepcionLast: InputConfigDocumentosCabComercial[] = [
  { key: 'moneda', orden: 1, column: 2 },
  { key: 'refere', orden: 2, column: 2 },
  { key: 'observ', orden: 3, column: 2 }
]

export const FORMULARIO_COMPROBANTE_PERCEPCION: InputConfigCabComercial = { 'first': inputsComprobantePercepcionFirst, 'last': inputsComprobantePercepcionLast, 'head': inputsComprobantePercepcionHeader }