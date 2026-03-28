import { keyComercial } from "@comercial/shared/utils/constantes"
import { keyLogistica } from "modulos/logistica/shared/utils/constantes"

export const DONT_VALIDATE_PRECIO = [
    keyComercial.GUIA_REMISION,
    keyLogistica.GUIA_INTERNA,
    keyLogistica.REQ_COMPRA,
    keyLogistica.ORDEN_COMPRA,
    keyLogistica.GUIA_DESPACHO,
    keyLogistica.GUIA_DESPACHO_OP
]

export const VALIDATE_TIPCAM = [
    keyComercial.COTIZACION,
    keyComercial.ORDEN_PEDIDO
]