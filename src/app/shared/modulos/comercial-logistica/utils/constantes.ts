import { keyComercial, mapTipoDocumentoComercial } from "@comercial/shared/utils/constantes"
import { TIPO_DOCUMENTO } from "@shared/utils/general/constantes"
import { keyLogistica, mapTipoDocumentoLogistica } from "modulos/logistica/shared/utils/constantes"

export const GLOSA_ORDEN_PEDIDO: keyDocumento[] = [
    keyComercial.ORDEN_PEDIDO,
    keyComercial.ORDEN_PEDIDO_PRODUCCION,
    keyComercial.ORDEN_DEVOLUCION
]

export const GLOSA_COTIZACION: keyDocumento[] = [
    keyComercial.COTIZACION,
    keyComercial.COTIZACION_PRODUCCION
]

export const GLOSA_FACTURACION: keyDocumento[] = [
    keyComercial.COMPROBANTE_VENTAS
]

export type keyDocumento = keyComercial | keyLogistica

export const DOCS_AYUDA_GENERAL: number[] = [
    TIPO_DOCUMENTO.FACTURA,
    TIPO_DOCUMENTO.BOLETA,
    TIPO_DOCUMENTO.NOTA_CREDITO,
    TIPO_DOCUMENTO.NOTA_DEBITO,
    TIPO_DOCUMENTO.COTIZACION,
    TIPO_DOCUMENTO.ORDEN_PEDIDO,
    TIPO_DOCUMENTO.GUIA_REMISION,
    TIPO_DOCUMENTO.GUIA_INTERNA,
    TIPO_DOCUMENTO.ORDEN_COMPRA,
    TIPO_DOCUMENTO.GUIA_INTERNA_PRODUCCION,
    TIPO_DOCUMENTO.REQ_COMPRA,
    TIPO_DOCUMENTO.REQ_COMPRA_IMPORTACION,
    TIPO_DOCUMENTO.PEDIDO_MATERIALES,
    TIPO_DOCUMENTO.ORDEN_DEVOLUCION,
    TIPO_DOCUMENTO.DOC_ORIGEN
]

export const HERENCIA_UNICA: number[] = [
    TIPO_DOCUMENTO.FACTURA,
    TIPO_DOCUMENTO.BOLETA,
    TIPO_DOCUMENTO.NOTA_CREDITO,
    TIPO_DOCUMENTO.PEDIDO_MATERIALES,
    TIPO_DOCUMENTO.DOC_ORIGEN
]

export const mapTipoDocumento: Partial<Record<keyDocumento, any>> = {
    ...mapTipoDocumentoComercial,
    ...mapTipoDocumentoLogistica
}