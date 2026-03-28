import { formatDecimal } from "shared-tsi";
import { RetencionCabecera } from "../models/retencion-request";
import { RetencionStore } from "../models/retencion-store";
import { PlanCuentas } from "@archivos/plan-cuentas/models/plan-cuentas-model";

export function mapToRetencionStore(data:RetencionCabecera, cuentaRet:PlanCuentas, cuentaIgv: PlanCuentas):RetencionStore {
    const { libro, periodo, mes, asiento, numint, serie, numero, moneda, femisi, tcamb01, tcamb02, codigo, razonc, cuentaigv, cuentaret } = data
    const tcambio = formatDecimal(tcamb01 / tcamb02, '1.3-3')
    return {
        libro,
        periodo,
        mes,
        serie,
        numero,
        moneda,
        femisi,
        tcambio,
        codpro: codigo,
        razonc,
        disabledProveedor: !!codigo,
        cuentaret,
        descuentaret: cuentaRet ? cuentaRet.nombre : '',
        disabledCuentaRet: !!cuentaret,
        cuentaigv,
        descuentaigv: cuentaIgv ? cuentaIgv.nombre : '',
        disabledCuentaIgv: !!cuentaigv,
        asiento,
        numint
        
    }


}