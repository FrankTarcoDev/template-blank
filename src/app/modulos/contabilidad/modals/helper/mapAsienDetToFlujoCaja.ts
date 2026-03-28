import { DetalleMantenerAsiento } from "@contabilidad/mantener-asiento/models/mantener-asiento-request";
import { FlujoCajaOperacion, RegistroFlujoCaja } from "../models/flujo-caja.model";
import { cleanNumber, formatFloat, sumarValores } from "shared-tsi";

export function mapAsientDetToFlujoCaja(det: DetalleMantenerAsiento[], deposito: DetalleMantenerAsiento, header: FlujoCajaOperacion): RegistroFlujoCaja[] {

    const { impor01, impor02 } = deposito

    const totalMN = formatFloat(sumarValores(det.map(mo => mo.impor01)))
    const totalME = formatFloat(sumarValores(det.map(mo => mo.impor02)))
    const ajustes = [
        { prop: 'impor01', total: Number(impor01), sumDetalles: totalMN },
        { prop: 'impor02', total: Number(impor02), sumDetalles: totalME }
    ]

    const ultimo = det[det.length - 1]

    ajustes.forEach(({ prop, total, sumDetalles }) => {
        const diferencia = total - sumDetalles
        if (diferencia !== 0) ultimo[prop] += diferencia
    })

    return det.map((d, index) => {
        return {
            libro: header.libro,
            periodo: header.periodo,
            mes: header.mes,
            secuencia: header.asiento,
            item: index + 1,
            concep: `REF-${d.serie || ''}-${d.numero || ''}`,
            codflu: header.codflu,
            coduni: header.coduni,
            disabledFlujo: header.disabledFlujo,
            disabledUnidad: header.disabledUnidad,
            tipdep: d.topera,
            cuenta: deposito.cuenta,
            importe: cleanNumber(d.importe),
            tipmon: d.moneda,
            impor01: cleanNumber(d.impor01),
            impor02: cleanNumber(d.impor02),
            tcamb01: d.tcambio01,
            tcamb02: d.tcambio02,
            situac: "A",
            desflu: header.desflu,
            desuni: header.desuni,
            dh: deposito.dh,
            codigo: d.codigo,
            razon: d.razon,
            serie: d.serie,
            numero: d.numero,
            tdocum: d.tdocum,
            cajaori: header.cajaori,
            tipo: header.tipo,
            docu: header.docume,
            tipcaja: header.tipcaja,
            doccaja: header.doccaja
        }
    })
}


// MAPPER PARA CAMBIO DE DOLARES

export function mapAsientDetToFlujoCajaCambioDolares(det: DetalleMantenerAsiento[], header: FlujoCajaOperacion): RegistroFlujoCaja[] {

    return det.map((d, index) => {
        return {
            libro: header.libro,
            periodo: header.periodo,
            mes: header.mes,
            secuencia: header.asiento,
            item: index + 1,
            concep: `REF-${d.serie || ''}-${d.numero || ''}`,
            codflu: header.codflu,
            coduni: header.coduni,
            disabledFlujo: header.disabledFlujo,
            disabledUnidad: header.disabledUnidad,
            tipdep: d.topera,
            cuenta: d.cuenta,
            importe: cleanNumber(d.importe),
            tipmon: d.moneda,
            impor01: cleanNumber(d.impor01),
            impor02: cleanNumber(d.impor02),
            tcamb01: d.tcambio01,
            tcamb02: d.tcambio02,
            situac: "A",
            desflu: header.desflu,
            desuni: header.desuni,
            dh: d.dh,
            codigo: d.codigo,
            razon: d.razon,
            serie: d.serie,
            numero: d.numero,
            tdocum: d.tdocum,
            cajaori: header.cajaori,
            tipo: header.tipo,
            docu: header.docume,
            tipcaja: header.tipcaja,
            doccaja: header.doccaja
        }
    })
}
