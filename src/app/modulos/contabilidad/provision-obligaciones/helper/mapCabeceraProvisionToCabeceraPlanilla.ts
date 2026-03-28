import { CabeceraPlanilla } from "@cuentas-pagar/planilla/planilla-shared/models/cuenta-cobrar-pagar.request";
import { CabeceraProvisionObligacionesRequest } from "../models/provision-obligaciones.request";
import { formatDecimal } from "shared-tsi";

export function mapCabeceraProvisionToCabeceraPlanilla(cabecera: CabeceraProvisionObligacionesRequest): CabeceraPlanilla {

    const { libro, periodo, mes, secuencia, dia, tipmon, concep, situac, situacda, tipcam, uaprob, femisi, codsuc } = cabecera

    return {
        libro,
        periodo,
        mes,
        asiento: secuencia,
        dia,
        tipmon,
        concepto: concep,
        situac,
        situacda,
        tipcam: formatDecimal(tipcam, '1.3-3'),
        uaprob,
        femisi,
        codsuc
    }

}