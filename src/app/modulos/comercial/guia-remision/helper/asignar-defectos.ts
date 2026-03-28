import { HeaderDataSender } from "@shared/modulos/comercial-logistica/models/datasender";
import { fechaActual } from "shared-tsi";

export const initGuiaRemision: HeaderDataSender = {
    tipdoc: 1,
    codmot: 1,
    femisi: fechaActual,
    fentreg: fechaActual,
    fordcom: fechaActual,
    tipcam: 0.0,
    incigv: false,
    comisi: 0,
    numero: 0
}
