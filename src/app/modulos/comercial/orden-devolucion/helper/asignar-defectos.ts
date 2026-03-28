import { HeaderDataSender } from "@shared/modulos/comercial-logistica/models/datasender";
import { fechaActual } from "shared-tsi";

export const initOrdenDevolucion: HeaderDataSender = {
    tipdoc: 1,
    codmot: 2,
    femisi: fechaActual,
    fentreg: fechaActual,
    tipcam: 0.0,
    incigv: false,
    comisi: 0
}