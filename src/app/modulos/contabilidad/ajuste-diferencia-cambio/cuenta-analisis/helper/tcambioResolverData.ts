import { TipoCambioListResponse } from "@archivos/tipo-cambio/models/tipo-cambio-response.model";
import { ConsultaDiferenciaCambio } from "@contabilidad/ajuste-diferencia-cambio/shared/models/consulta-diferencia-cambio";
import { formatDecimal } from "shared-tsi";

export function tCambioResolverData(mainData:ConsultaDiferenciaCambio, data?: TipoCambioListResponse) {
    mainData.tcamb01 = !data ? 0 : formatDecimal(data.compra, '1.3-3');
    mainData.tcamb02 = !data ? 0 : formatDecimal(data.venta, '1.3-3');
}