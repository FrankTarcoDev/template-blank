import { InputConfigCabLogistica } from "modulos/logistica/shared/ui/cabecera-documento-logistica/utils/configuracion-logistica"
import { InputConfigDocumentosCabLogistica } from "modulos/logistica/shared/ui/cabecera-documento-logistica/utils/input-config-documentos-cab-logistica"

export const inputsGuiaInternaHeader: InputConfigDocumentosCabLogistica[] = [
  { key: 'femisi', orden: 1, column: 3 },
  { key: 'tipcam', orden: 2, column: 3 },
  { key: 'igv', orden: 3, column: 3 },
  { key: 'incigv', orden: 4, column: 3 },
  { key: 'docpadre', orden: 5, column: 3 }
]

export const inputsGuiaInternaFirst: InputConfigDocumentosCabLogistica[] = [
  { key: 'id', orden: 1, column: 1 },
  { key: 'motivo', orden: 2, column: 1 },
  { key: 'serie', orden: 3, column: 1 },
  { key: 'cliente', orden: 4, column: 1 },
  { key: 'dident', orden: 5, column: 1, aux: 'telefax' },
  { key: 'razonc', orden: 6, column: 1 },
  { key: 'direcgeneral', orden: 7, column: 1 },
  { key: 'contac', orden: 8, column: 1 },
  { key: 'email', orden: 9, column: 1 }
]

export const inputsGuiaInternaLast: InputConfigDocumentosCabLogistica[] = [
  { key: 'moneda', orden: 1, column: 2 },
  { key: 'almdefecto', orden: 2, column: 2, aux: 'tipinv' },
  { key: 'almdestino', orden: 3, column: 2 },
  { key: 'ordencompra', orden: 4, column: 2, aux: 'fecha' },
  { key: 'factura', orden: 5, column: 2, aux: 'fecha' },
  { key: 'guiaremision', orden: 6, column: 2, aux: 'fecha' },
  { key: 'observ', orden: 7, column: 2 },
  { key: 'refere', orden: 8, column: 2 }
]

export const FORMULARIO_GUIA_INTERNA: InputConfigCabLogistica = { 'first': inputsGuiaInternaFirst, 'last': inputsGuiaInternaLast, 'head': inputsGuiaInternaHeader }


export const inputsGuiaInternaOCHeader: InputConfigDocumentosCabLogistica[] = [
  { key: 'femisi', orden: 1, column: 3 },
  { key: 'tipcam', orden: 2, column: 3 },
  { key: 'igv', orden: 3, column: 3 },
  { key: 'incigv', orden: 4, column: 3 },
  { key: 'docpadre', orden: 5, column: 3 }
]

export const inputsGuiaInternaOCFirst: InputConfigDocumentosCabLogistica[] = [
  { key: 'motivo', orden: 1, column: 1 },
  { key: 'serie', orden: 2, column: 1 },
  { key: 'proveedor', orden: 3, column: 1 },
  { key: 'dident', orden: 4, column: 1, aux: 'telefax' },
  { key: 'razonc', orden: 5, column: 1 },
  { key: 'direcgeneral', orden: 6, column: 1 },
  { key: 'contac', orden: 7, column: 1 },
  { key: 'email', orden: 8, column: 1 }
]

export const inputsGuiaInternaOCLast: InputConfigDocumentosCabLogistica[] = [
  { key: 'moneda', orden: 1, column: 2 },
  { key: 'almdefecto', orden: 2, column: 2, aux: 'tipinv' },
  { key: 'almdestino', orden: 3, column: 2 },
  { key: 'ordencompra', orden: 4, column: 2, aux: 'fecha' },
  { key: 'factura', orden: 5, column: 2, aux: 'fecha' },
  { key: 'guiaremision', orden: 6, column: 2, aux: 'fecha' },
  { key: 'observ', orden: 7, column: 2 },
  { key: 'refere', orden: 8, column: 2 }
]

export const FORMULARIO_GUIA_INTERNA_OC: InputConfigCabLogistica = { 'first': inputsGuiaInternaOCFirst, 'last': inputsGuiaInternaOCLast, 'head': inputsGuiaInternaOCHeader }



export const inputsGuiaInternaIngresoCanjeHeader: InputConfigDocumentosCabLogistica[] = [
  { key: 'femisi', orden: 1, column: 3 },
  { key: 'tipcam', orden: 2, column: 3 },
  { key: 'igv', orden: 3, column: 3 },
  { key: 'incigv', orden: 4, column: 3 },
  { key: 'docpadre', orden: 5, column: 3 }
]

export const inputsGuiaInternaIngresoCanjeFirst: InputConfigDocumentosCabLogistica[] = [
  { key: 'motivo', orden: 1, column: 1 },
  { key: 'serie', orden: 2, column: 1 },
  { key: 'cliente', orden: 3, column: 1 },
  { key: 'dident', orden: 4, column: 1, aux: 'telefax' },
  { key: 'razonc', orden: 5, column: 1 },
  { key: 'direcgeneral', orden: 6, column: 1 }
]

export const inputsGuiaInternaIngresoCanjeLast: InputConfigDocumentosCabLogistica[] = [
  { key: 'moneda', orden: 1, column: 2 },
  { key: 'almdestino', orden: 3, column: 2 },
  { key: 'guiaremision', orden: 6, column: 2, aux: 'fecha' },
  { key: 'observ', orden: 7, column: 2 },
  { key: 'refere', orden: 8, column: 2 }
]

export const FORMULARIO_GUIA_INTERNA_INGRESO_CANJE: InputConfigCabLogistica = { 'first': inputsGuiaInternaIngresoCanjeFirst, 'last': inputsGuiaInternaIngresoCanjeLast, 'head': inputsGuiaInternaIngresoCanjeHeader }



export const inputsGuiaInternaServiciosHeader: InputConfigDocumentosCabLogistica[] = [
  { key: 'femisi', orden: 1, column: 3 },
  { key: 'tipcam', orden: 2, column: 3 },
  { key: 'igv', orden: 3, column: 3 },
  { key: 'incigv', orden: 4, column: 3 },
  { key: 'docpadre', orden: 5, column: 3 }
]

export const inputsGuiaInternaServiciosFirst: InputConfigDocumentosCabLogistica[] = [
  { key: 'motivo', orden: 1, column: 1 },
  { key: 'serie', orden: 2, column: 1 },
  { key: 'proveedor', orden: 3, column: 1 },
  { key: 'dident', orden: 4, column: 1, aux: 'telefax' },
  { key: 'razonc', orden: 5, column: 1 },
  { key: 'direcgeneral', orden: 6, column: 1 },
  { key: 'contac', orden: 7, column: 1 },
  { key: 'email', orden: 8, column: 1 }
]

export const inputsGuiaInternaServiciosLast: InputConfigDocumentosCabLogistica[] = [
  { key: 'moneda', orden: 1, column: 2 },
  { key: 'almdefecto', orden: 2, column: 2, aux: 'tipinv' },
  { key: 'ordencompra', orden: 3, column: 2, aux: 'emision' },
  { key: 'factura', orden: 4, column: 2, aux: 'emision' },
  { key: 'guiaremision', orden: 5, column: 2, aux: 'emision' },
  { key: 'observ', orden: 6, column: 2 },
  { key: 'refere', orden: 7, column: 2 }
]

export const FORMULARIO_GUIA_INTERNA_SERVICIOS: InputConfigCabLogistica = { 'first': inputsGuiaInternaServiciosFirst, 'last': inputsGuiaInternaServiciosLast, 'head': inputsGuiaInternaServiciosHeader }



export const inputsGuiaDespachoHeader: InputConfigDocumentosCabLogistica[] = [
  { key: 'femisi', orden: 1, column: 3 },
  { key: 'tipcam', orden: 2, column: 3 },
  { key: 'igv', orden: 3, column: 3 },
  { key: 'incigv', orden: 4, column: 3 },
  { key: 'docpadre', orden: 5, column: 3 }
]

export const inputsGuiaDespachoFirst: InputConfigDocumentosCabLogistica[] = [
  { key: 'id', orden: 1, column: 1 },
  { key: 'motivo', orden: 2, column: 1 },
  { key: 'serie', orden: 3, column: 1 },
  { key: 'cliente', orden: 4, column: 1 },
  { key: 'dident', orden: 5, column: 1 },
  { key: 'razonc', orden: 6, column: 1 },
  { key: 'direcgeneral', orden: 7, column: 1 },
  { key: 'contac', orden: 8, column: 1 },
  { key: 'email', orden: 9, column: 1 }
]

export const inputsGuiaDespachoLast: InputConfigDocumentosCabLogistica[] = [
  { key: 'moneda', orden: 1, column: 2 },
  { key: 'almdestino', orden: 2, column: 2 },
  { key: 'almdefecto', orden: 3, column: 2, aux: 'tipinv' },
  { key: 'observ', orden: 4, column: 2 },
  { key: 'refere', orden: 5, column: 2 }
]

export const FORMULARIO_GUIA_DESPACHO: InputConfigCabLogistica = { 'first': inputsGuiaDespachoFirst, 'last': inputsGuiaDespachoLast, 'head': inputsGuiaDespachoHeader }



export const inputsGuiaDespachoOPHeader: InputConfigDocumentosCabLogistica[] = [
  { key: 'femisi', orden: 1, column: 3 },
  { key: 'tipcam', orden: 2, column: 3 },
  { key: 'igv', orden: 3, column: 3 },
  { key: 'incigv', orden: 4, column: 3 },
  { key: 'docpadre', orden: 5, column: 3 }
]

export const inputsGuiaDespachoOPFirst: InputConfigDocumentosCabLogistica[] = [
  { key: 'motivo', orden: 1, column: 1 },
  { key: 'serie', orden: 2, column: 1 },
  { key: 'proveedor', orden: 3, column: 1 },
  { key: 'dident', orden: 4, column: 1 },
  { key: 'razonc', orden: 5, column: 1 },
  { key: 'direcgeneral', orden: 6, column: 1 },
  { key: 'contac', orden: 7, column: 1 },
  { key: 'email', orden: 8, column: 1 }
]

export const inputsGuiaDespachoOPLast: InputConfigDocumentosCabLogistica[] = [
  { key: 'moneda', orden: 1, column: 2 },
  { key: 'almdefecto', orden: 2, column: 2, aux: 'tipinv' },
  { key: 'observ', orden: 3, column: 2 },
  { key: 'refere', orden: 4, column: 2 }
]

export const FORMULARIO_GUIA_DESPACHO_OP: InputConfigCabLogistica = { 'first': inputsGuiaDespachoOPFirst, 'last': inputsGuiaDespachoOPLast, 'head': inputsGuiaDespachoOPHeader }