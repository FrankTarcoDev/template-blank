import { FactoresListComercial, HeaderDataSender } from "@shared/modulos/comercial-logistica/models/datasender";
import { fechaActual } from "shared-tsi";

export const initComprobantePercepcion: HeaderDataSender = {
    femisi: fechaActual
}

export const initFactores: FactoresListComercial = {
    cantidad: 2,
    precio: 2,
    descuentos: 2,
    impresionAuto: false
}