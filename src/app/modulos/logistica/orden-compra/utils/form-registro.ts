import { InputConfigCabLogistica } from "modulos/logistica/shared/ui/cabecera-documento-logistica/utils/configuracion-logistica"
import { InputConfigDocumentosCabLogistica } from "modulos/logistica/shared/ui/cabecera-documento-logistica/utils/input-config-documentos-cab-logistica"

export const inputsOrdenCompraHeader: InputConfigDocumentosCabLogistica[] = [
  { key: 'femisi', orden: 1, column: 3 },
  { key: 'tipcam', orden: 2, column: 3 },
  { key: 'igv', orden: 3, column: 3 },
  { key: 'incigv', orden: 4, column: 3 },
  { key: 'docpadre', orden: 5, column: 3, aux: 'ocompra' }
]

export const inputsOrdenCompraFirst: InputConfigDocumentosCabLogistica[] = [
  { key: 'motivo', orden: 1, column: 1 },
  { key: 'serie', orden: 2, column: 1 },
  { key: 'proveedor', orden: 3, column: 1 },
  { key: 'dident', orden: 4, column: 1, aux: 'telefax' },
  { key: 'retenpercep', orden: 5, column: 1 },
  { key: 'razonc', orden: 6, column: 1 },
  { key: 'direcgeneral', orden: 7, column: 1 },
  { key: 'entrega', orden: 8, column: 1 },
  { key: 'contac', orden: 9, column: 1 },
  { key: 'email', orden: 10, column: 1 },
  { key: 'vendedor', orden: 11, column: 2 },
  { key: 'lugarentrega', orden: 12, column: 1 }
]

export const inputsOrdenCompraLast: InputConfigDocumentosCabLogistica[] = [
  { key: 'moneda', orden: 1, column: 2 },
  { key: 'refere', orden: 2, column: 2 },
  { key: 'tipocompra', orden: 3, column: 2 },
  { key: 'condipag', orden: 4, column: 2 },
  { key: 'area', orden: 5, column: 2 },
  { key: 'factura', orden: 6, column: 2 },
  { key: 'fecfactura', orden: 7, column: 2 },
  { key: 'contenedor', orden: 8, column: 2 },
  { key: 'observ', orden: 9, column: 2 },
  { key: 'comentario', orden: 10, column: 2 }
]

export const FORMULARIO_ORDEN_COMPRA: InputConfigCabLogistica = { 'first': inputsOrdenCompraFirst, 'last': inputsOrdenCompraLast, 'head': inputsOrdenCompraHeader }