import { HeaderDataSender } from "@shared/modulos/comercial-logistica/models/datasender";
import { fechaActual } from "shared-tsi";

export const initRequerimientoCompra: HeaderDataSender = {
    tipdoc: 1,
    codmot: 1,
    femisi: fechaActual,
    tipcam: 0.0,
    incigv: false,
    comisi: 0
}