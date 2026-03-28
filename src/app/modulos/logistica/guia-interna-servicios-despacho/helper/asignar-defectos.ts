import { HeaderDataSender } from "@shared/modulos/comercial-logistica/models/datasender";
import { fechaActual } from "shared-tsi";

export const initGuiaInterna: HeaderDataSender = {
    tipdoc: 1,
    codmot: 1,
    femisi: fechaActual,
    fentreg: fechaActual,
    fecOrdCompra: fechaActual,
    fecFactura: fechaActual,
    fecGremision: fechaActual,
    tipcam: 0.0,
    incigv: false,
    comisi: 0
}