import { DetalleMantenerAsiento } from "@contabilidad/mantener-asiento/models/mantener-asiento-request";
import { formatFloat } from "shared-tsi";

export function recalculateImportsAsienDet(details: DetalleMantenerAsiento[], distribucionPagos:number[], deposito:DetalleMantenerAsiento): DetalleMantenerAsiento[] {
    const {impor01, impor02} = deposito

    return details.map((cuenta, index) => {
        const porcentaje = distribucionPagos[index] / 100
        const importe01 = formatFloat(+impor01 * porcentaje)
        const importe02 = formatFloat(+impor02 * porcentaje)
        return {
            ...cuenta,
            impor01: importe01,
            impor02: importe02,
            importe: cuenta.moneda === 'USD' ? importe02 : importe01
        }
    })

}