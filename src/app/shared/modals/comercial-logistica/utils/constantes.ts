import { TIPO_DOCUMENTO } from "@shared/utils/general/constantes"
import { ItemGenerico } from "shared-tsi"

export const tipoStockList: ItemGenerico[] = [
    { codigo: 0, descri: 'Liquidados' },
    { codigo: 1, descri: 'En stock' },
    { codigo: 2, descri: 'Solo negativos' }
]

export const docsWithEstado = [
    TIPO_DOCUMENTO.ORDEN_PEDIDO,
    TIPO_DOCUMENTO.ORDEN_COMPRA,
    TIPO_DOCUMENTO.ORDEN_COMPRA_IMPORTACION,
    TIPO_DOCUMENTO.CONTRATO,
    TIPO_DOCUMENTO.REQ_RENDICION,
    TIPO_DOCUMENTO.ORDEN_DEVOLUCION
]