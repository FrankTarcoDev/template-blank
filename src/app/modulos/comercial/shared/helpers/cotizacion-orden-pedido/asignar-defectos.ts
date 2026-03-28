import { HeaderDataSender } from "@shared/modulos/comercial-logistica/models/datasender";
import { fechaActual } from "shared-tsi";

export const initCotizacionOrdenPedido: HeaderDataSender = {
    tipdoc: 1,
    codmot: 1,
    femisi: fechaActual,
    fentreg: fechaActual,
    tipcam: 0.0,
    incigv: false,
    comisi: 0
}
export const initDevolucionRecargo: HeaderDataSender = {
    tipdoc: 7,
    codmot: 1,
    femisi: fechaActual,
    fentreg: fechaActual,
    tipcam: 0.0,
    incigv: false,
    comisi: 0
}