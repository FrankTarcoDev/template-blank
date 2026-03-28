import { ConsultaDiferenciaCambio } from "@contabilidad/ajuste-diferencia-cambio/shared/models/consulta-diferencia-cambio";
import { DiferenciaCambioCuentaRequest } from "../models/diferencia-cambio-cuenta.request";
import { PlanCuentas } from "@archivos/plan-cuentas/models/plan-cuentas-model";
import { cleanNumber, validaArray } from "shared-tsi";

export function mapToDiferenciaCambioCuentaRequest(data:ConsultaDiferenciaCambio, cuentas?: PlanCuentas[]): DiferenciaCambioCuentaRequest {
    const cuentasStr = validaArray(cuentas) ? cuentas.map( c => c.cuenta).join(',') : ''
    return {
        fecha: data.fecha,
        fechaTipoCambio: data.femisi,
        tcambio_compra: cleanNumber(data.tcamb01),
        tcambio_venta: cleanNumber(data.tcamb02),
        moneda: data.moneda,
        codlib: data.libro,
        cuentas: cuentasStr
    }

}