import { InputConfigCabLogistica } from "modulos/logistica/shared/ui/cabecera-documento-logistica/utils/configuracion-logistica"
import { InputConfigDocumentosCabLogistica } from "modulos/logistica/shared/ui/cabecera-documento-logistica/utils/input-config-documentos-cab-logistica"

export const inputsTomaInventarioHeader: InputConfigDocumentosCabLogistica[] = [
  { key: 'situacion', orden: 1, column: 3 },
  { key: 'periodo', orden: 2, column: 3 },
  { key: 'femisi', orden: 3, column: 3 },
  { key: 'tipcam', orden: 4, column: 3 }
]

export const inputsTomaInventarioFirst: InputConfigDocumentosCabLogistica[] = [
  { key: 'serie', orden: 1, column: 1 },
  { key: 'motivo', orden: 2, column: 1 },
  { key: 'tipinv', orden: 3, column: 1 },
  { key: 'almdefecto', orden: 4, column: 1 }
]

export const inputsTomaInventarioLast: InputConfigDocumentosCabLogistica[] = [
  { key: 'moneda', orden: 1, column: 2 },
  { key: 'numint', orden: 2, column: 2 }
]

export const FORMULARIO_TOMA_INVENTARIO: InputConfigCabLogistica = { 'first': inputsTomaInventarioFirst, 'last': inputsTomaInventarioLast, 'head': inputsTomaInventarioHeader }