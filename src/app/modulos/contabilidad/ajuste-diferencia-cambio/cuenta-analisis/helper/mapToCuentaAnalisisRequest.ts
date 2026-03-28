import { ConsultaDiferenciaCambio } from "@contabilidad/ajuste-diferencia-cambio/shared/models/consulta-diferencia-cambio";
import { CuentaAnalisisRequest } from "../models/cuenta-analisis.request";
import { cleanNumber } from "shared-tsi";

export const mapToCuentaAnalisisRequest = (data:ConsultaDiferenciaCambio): CuentaAnalisisRequest => {
    return {
        codlib: data.libro,
        codtana: data.codtana,
        fecha: data.fecha,
        tcambio_compra: cleanNumber(data.tcamb01),
        tcambio_venta: cleanNumber(data.tcamb02),
        moneda: data.moneda,
        codprov: data.disabledCli ? data.codcli : null
    }
}