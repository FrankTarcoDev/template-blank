import { ConsultaDiferenciaCambio } from "@contabilidad/ajuste-diferencia-cambio/shared/models/consulta-diferencia-cambio";
import { AsientoCierreRequest } from "../models/asiento-cierre.request";
import { cleanNumber } from "shared-tsi";

export function mapToAsientoCierreRequest(sender: ConsultaDiferenciaCambio, stepValue: number): AsientoCierreRequest {

    return {
        libro: sender.libro,
        femisi: sender.fecha,
        tccompra: cleanNumber(sender.tcamb01),
        tcventa: cleanNumber(sender.tcamb02),
        tipocierre: stepValue
    }

}