import { InputConfigDocumentosCabComercial } from "./input-config-documentos-cab-comercial"
import { keyComercial } from "../../../utils/constantes"
import { FORMULARIO_COTIZACION } from "@comercial/cotizacion/utils/form-registro"
import { FORMULARIO_ORDEN_PEDIDO } from "@comercial/orden-pedido/utils/form-registro"
import { FORMULARIO_GUIA_REMISION, FORMULARIO_GUIA_REMISION_EXTEMPORANEO, FORMULARIO_GUIA_REMISION_INGRESO } from "@comercial/guia-remision/utils/form-registro"
import { FORMULARIO_COMPROBANTE_PERCEPCION } from "@comercial/percepcion/comprobante-percepcion/utils/form-registro"
import { FORMULARIO_ORDEN_DEVOLUCION } from "@comercial/orden-devolucion/utils/form-registro"
import { FORMULARIO_COMPROBANTE_VENTAS, FORMULARIO_COMPROBANTE_VENTAS_EXTEMPORANEO } from "@comercial/ventas-factura-guia/utils/form-registro"
import { TIPO_DOCUMENTO } from "@shared/utils/general/constantes"

export interface InputConfigCabComercial {
  first?: InputConfigDocumentosCabComercial[],
  last?: InputConfigDocumentosCabComercial[],
  head?: InputConfigDocumentosCabComercial[]
}

export const serviciosEjecutarComercial = {
  'clases': new Set([
    keyComercial.COTIZACION,
    keyComercial.COTIZACION_PRODUCCION,
    keyComercial.ORDEN_PEDIDO,
    keyComercial.ORDEN_PEDIDO_PRODUCCION,
    keyComercial.GUIA_REMISION,
    keyComercial.GUIA_REMISION_EXTEMPORANEO,
    keyComercial.COMPROBANTE_VENTAS,
    keyComercial.COMPROBANTE_DEVOLUCION_RECARGO,
    keyComercial.COMPROBANTE_VENTAS_EXTEMPORANEO,
    keyComercial.GUIA_REMISION_INGRESO
  ]),
  'cobrador': new Set([
    keyComercial.COMPROBANTE_PERCEPCION
  ])
}

export const titleComercialComponent = {
  [keyComercial.COTIZACION]: 'Cotización',
  [keyComercial.COTIZACION_PRODUCCION]: 'Cotización por producción',
  [keyComercial.ORDEN_PEDIDO]: 'Orden de pedido',
  [keyComercial.ORDEN_PEDIDO_PRODUCCION]: 'Orden de pedido por producción',
  [keyComercial.COMPROBANTE_PERCEPCION]: 'Comprobante de percepción',
  [keyComercial.ORDEN_DEVOLUCION]: 'Orden de devolución',
  [keyComercial.GUIA_REMISION]: 'Guía de remisión',
  [keyComercial.GUIA_REMISION_EXTEMPORANEO]: 'Guía de remisión extemporáneo',
  [keyComercial.COMPROBANTE_VENTAS]: 'Factura / Boleta',
  [keyComercial.COMPROBANTE_DEVOLUCION_RECARGO]: 'Nota de crédito / Débito',
  [keyComercial.COMPROBANTE_VENTAS_EXTEMPORANEO]: 'Comprobante de ventas extemporáneo',
  [keyComercial.GUIA_REMISION_INGRESO]: 'Guía de remisión ingreso'
}

export const nombreReferenciaComercial = {
  [keyComercial.COTIZACION]: 'Orden de cotización',
  [keyComercial.COTIZACION_PRODUCCION]: 'Orden de cotización',
  [keyComercial.ORDEN_PEDIDO]: 'Orden de compra',
  [keyComercial.ORDEN_PEDIDO_PRODUCCION]: 'Orden de compra',
  [keyComercial.ORDEN_DEVOLUCION]: 'Orden de compra',
  [keyComercial.GUIA_REMISION]: 'Orden de compra',
  [keyComercial.GUIA_REMISION_EXTEMPORANEO]: 'Orden de compra',
  [keyComercial.COMPROBANTE_VENTAS]: 'Orden de compra',
  [keyComercial.COMPROBANTE_DEVOLUCION_RECARGO]: 'Orden de compra',
  [keyComercial.COMPROBANTE_VENTAS_EXTEMPORANEO]: 'Orden de compra',
  [keyComercial.GUIA_REMISION_INGRESO]: 'Orden de compra'
}

export const configInputsComercial = {
  [keyComercial.COTIZACION]: FORMULARIO_COTIZACION,
  [keyComercial.COTIZACION_PRODUCCION]: FORMULARIO_COTIZACION,
  [keyComercial.ORDEN_PEDIDO]: FORMULARIO_ORDEN_PEDIDO,
  [keyComercial.ORDEN_PEDIDO_PRODUCCION]: FORMULARIO_ORDEN_PEDIDO,
  [keyComercial.GUIA_REMISION]: FORMULARIO_GUIA_REMISION,
  [keyComercial.GUIA_REMISION_EXTEMPORANEO]: FORMULARIO_GUIA_REMISION_EXTEMPORANEO,
  [keyComercial.COMPROBANTE_PERCEPCION]: FORMULARIO_COMPROBANTE_PERCEPCION,
  [keyComercial.ORDEN_DEVOLUCION]: FORMULARIO_ORDEN_DEVOLUCION,
  [keyComercial.COMPROBANTE_VENTAS]: FORMULARIO_COMPROBANTE_VENTAS,
  [keyComercial.COMPROBANTE_DEVOLUCION_RECARGO]: FORMULARIO_COMPROBANTE_VENTAS,
  [keyComercial.COMPROBANTE_VENTAS_EXTEMPORANEO]: FORMULARIO_COMPROBANTE_VENTAS_EXTEMPORANEO,
  [keyComercial.GUIA_REMISION_INGRESO]: FORMULARIO_GUIA_REMISION_INGRESO
}

export const documentosTipoFiltroConstComercial = {
  [keyComercial.COTIZACION]: null,
  [keyComercial.COTIZACION_PRODUCCION]: null,
  [keyComercial.COMPROBANTE_VENTAS]: [1, 3],
  [keyComercial.COMPROBANTE_DEVOLUCION_RECARGO]: [7, 8],
}

export const docsSinClasesComercial = [
  keyComercial.COMPROBANTE_PERCEPCION,
  keyComercial.ORDEN_DEVOLUCION,
  keyComercial.GUIA_REMISION_INGRESO
]

export const docsConClaseDocPadreOrdenPedidoComercial = [
  keyComercial.ORDEN_PEDIDO,
  keyComercial.ORDEN_PEDIDO_PRODUCCION,
  keyComercial.GUIA_REMISION,
  keyComercial.GUIA_REMISION_EXTEMPORANEO,
  keyComercial.ORDEN_DEVOLUCION,
  keyComercial.COMPROBANTE_DEVOLUCION_RECARGO,
  keyComercial.COMPROBANTE_VENTAS,
  keyComercial.COMPROBANTE_VENTAS_EXTEMPORANEO
]

export const docsConCobrador = [
  keyComercial.COMPROBANTE_PERCEPCION
]

export const docsConMotingTrue = [
  keyComercial.ORDEN_DEVOLUCION,
  keyComercial.GUIA_REMISION_INGRESO

]

const DOCS_AYUDA_ORDEN_PEDIDO: number[] = [TIPO_DOCUMENTO.COTIZACION]
const DOCS_AYUDA_ORDEN_DEVOLUCION: number[] = [TIPO_DOCUMENTO.FACTURA, TIPO_DOCUMENTO.BOLETA, TIPO_DOCUMENTO.GUIA_REMISION]
const DOCS_AYUDA_GUIA_REMISION_INGRESO: number[] = [TIPO_DOCUMENTO.FACTURA, TIPO_DOCUMENTO.BOLETA, TIPO_DOCUMENTO.COTIZACION, TIPO_DOCUMENTO.ORDEN_PEDIDO, TIPO_DOCUMENTO.GUIA_INTERNA, TIPO_DOCUMENTO.ORDEN_DEVOLUCION]

export const configDocAyuda = {
  [keyComercial.ORDEN_PEDIDO]: DOCS_AYUDA_ORDEN_PEDIDO,
  [keyComercial.ORDEN_PEDIDO_PRODUCCION]: DOCS_AYUDA_ORDEN_PEDIDO,
  [keyComercial.ORDEN_DEVOLUCION]: DOCS_AYUDA_ORDEN_DEVOLUCION,
  [keyComercial.GUIA_REMISION_INGRESO]: DOCS_AYUDA_GUIA_REMISION_INGRESO
}

const DOCS_PERMITE_MODIFICAR_ALMACEN_GUIA_REMISION: number[] = [TIPO_DOCUMENTO.COTIZACION, TIPO_DOCUMENTO.ORDEN_PEDIDO, TIPO_DOCUMENTO.FACTURA, TIPO_DOCUMENTO.BOLETA]
const DOCS_PERMITE_MODIFICAR_ALMACEN_ORDEN_PEDIDO: number[] = [TIPO_DOCUMENTO.COTIZACION]

export const docsPermiteModificarAlmacen = {
  [keyComercial.GUIA_REMISION]: DOCS_PERMITE_MODIFICAR_ALMACEN_GUIA_REMISION,
  [keyComercial.ORDEN_PEDIDO]: DOCS_PERMITE_MODIFICAR_ALMACEN_ORDEN_PEDIDO,
  [keyComercial.ORDEN_PEDIDO_PRODUCCION]: DOCS_PERMITE_MODIFICAR_ALMACEN_ORDEN_PEDIDO
}

export const DOCS_VALIDA_ETIQUETAS_REPETIDAS: string[] = [keyComercial.COMPROBANTE_VENTAS, keyComercial.ORDEN_PEDIDO, keyComercial.ORDEN_PEDIDO_PRODUCCION, keyComercial.GUIA_REMISION, keyComercial.COMPROBANTE_VENTAS_EXTEMPORANEO]
