import { InputConfigCabLogistica } from "modulos/logistica/shared/ui/cabecera-documento-logistica/utils/configuracion-logistica"
import { InputConfigDocumentosCabLogistica } from "modulos/logistica/shared/ui/cabecera-documento-logistica/utils/input-config-documentos-cab-logistica"

export const inputsReqCompraHeader: InputConfigDocumentosCabLogistica[] = [
  { key: 'femisi', orden: 1, column: 3 },
  { key: 'tipcam', orden: 2, column: 3 },
  { key: 'igv', orden: 3, column: 3 },
  { key: 'incigv', orden: 4, column: 3 },
  { key: 'docpadre', orden: 5, column: 3 }
]

export const inputsReqCompraFirst: InputConfigDocumentosCabLogistica[] = [
  { key: 'motivo', orden: 1, column: 1 },
  { key: 'serie', orden: 2, column: 1 },
  { key: 'proveedor', orden: 3, column: 1 },
  { key: 'dident', orden: 4, column: 1, aux: 'telefax' },
  { key: 'retenpercep', orden: 5, column: 1 },
  { key: 'razonc', orden: 6, column: 1 },
  { key: 'direcgeneral', orden: 7, column: 1 },
  { key: 'contac', orden: 8, column: 1 },
  { key: 'email', orden: 9, column: 1 }
]

export const inputsReqCompraLast: InputConfigDocumentosCabLogistica[] = [
  { key: 'moneda', orden: 1, column: 2 },
  { key: 'refere', orden: 2, column: 2 },
  { key: 'tipocompra', orden: 3, column: 2 },
  { key: 'vendedor', orden: 4, column: 2 },
  { key: 'area', orden: 5, column: 2 },
  { key: 'observ', orden: 6, column: 2 },
  { key: 'comentario', orden: 7, column: 2 }
]

export const FORMULARIO_REQ_COMPRA: InputConfigCabLogistica = { 'first': inputsReqCompraFirst, 'last': inputsReqCompraLast, 'head': inputsReqCompraHeader }