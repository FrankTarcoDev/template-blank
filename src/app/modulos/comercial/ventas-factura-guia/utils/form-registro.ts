import { InputConfigCabComercial } from "@comercial/shared/ui/cabecera-documento-comercial/utils/configuracion-comercial"
import { InputConfigDocumentosCabComercial } from "@comercial/shared/ui/cabecera-documento-comercial/utils/input-config-documentos-cab-comercial"


export const inputsComprobanteVentaHeader: InputConfigDocumentosCabComercial[] = [
  { key: 'femisi', orden: 1, column: 3 },
  { key: 'tipcam', orden: 2, column: 3 },
  { key: 'igv', orden: 3, column: 3 },
  { key: 'incigv', orden: 4, column: 3 },
  { key: 'docpadre', orden: 5, column: 3 ,aux:'validation' },
  { key: 'docpadre', orden: 6, column: 3 ,aux:'comprobante' },
  { key: 'hrordpedido', orden: 7, column: 3 },
  { key: 'correlativo', orden: 8, column: 3 }
]

export const inputsComprobanteVentaExtemporaneoHeader: InputConfigDocumentosCabComercial[] = [
  { key: 'femisi', orden: 1, column: 3 },
  { key: 'tipcam', orden: 2, column: 3 },
  { key: 'igv', orden: 3, column: 3 },
  { key: 'incigv', orden: 4, column: 3 },
  { key: 'docpadre', orden: 5, column: 3 ,aux:'validation' },
  { key: 'docpadre', orden: 6, column: 3 ,aux:'comprobante' },
  { key: 'hrordpedido', orden: 7, column: 3 }
]

export const inputsComprobanteVentaFirst: InputConfigDocumentosCabComercial[] = [
  { key: 'comproselect', orden: 1, column: 2 },
  { key: 'motivo', orden: 2, column: 1 },
  { key: 'serie', orden: 3, column: 1 },
  { key: 'cliente', orden: 4, column: 1 },
  { key: 'inputdidentcompro', orden: 5, column: 1},
  { key: 'razonc', orden: 6, column: 1 },
  { key: 'direc', orden: 7, column: 1 },
  { key: 'trans1', orden: 8, column: 1 },
  { key: 'trans2', orden: 9, column: 1 },
  { key: 'enviar' , orden: 10, column: 1 }
]

export const inputsComprobanteVentaExtemporaneoFirst: InputConfigDocumentosCabComercial[] = [
  { key: 'comproselect', orden: 1, column: 2 },
  { key: 'motivo', orden: 2, column: 1 },
  { key: 'serie', orden: 3, column: 1 ,aux:'extemporaneo' },
  { key: 'cliente', orden: 4, column: 1 },
  { key: 'inputdidentcompro', orden: 5, column: 1},
  { key: 'razonc', orden: 6, column: 1 },
  { key: 'direc', orden: 7, column: 1 },
  { key: 'trans1', orden: 8, column: 1 },
  { key: 'trans2', orden: 9, column: 1 },
  { key: 'enviar' , orden: 10, column: 1 }
]

export const inputsComprobanteVentaLast: InputConfigDocumentosCabComercial[] = [
  { key: 'moneda', orden: 1, column: 2, aux:'comisi' },
  { key: 'refere', orden: 2, column: 2 },
  { key: 'vendedor', orden: 3, column: 2 },
  { key: 'condipag', orden: 4, column: 2 },
  { key: 'observ', orden: 5, column: 2 },
  { key: 'comentario', orden: 6, column: 2 },
  { key: 'proyec', orden: 7, column: 2 }

]
export const FORMULARIO_COMPROBANTE_VENTAS:InputConfigCabComercial = { 'first': inputsComprobanteVentaFirst, 'last': inputsComprobanteVentaLast, 'head': inputsComprobanteVentaHeader }
export const FORMULARIO_COMPROBANTE_VENTAS_EXTEMPORANEO:InputConfigCabComercial = { 'first': inputsComprobanteVentaExtemporaneoFirst, 'last': inputsComprobanteVentaLast, 'head': inputsComprobanteVentaExtemporaneoHeader }