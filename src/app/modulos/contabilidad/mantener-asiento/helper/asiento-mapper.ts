import { calcularTipoCambio } from "@contabilidad/shared/utils/fn-calculate-tcambio"
import { CabeceraMantenerAsiento, DetalleMantenerAsiento, MantenerAsientoRequest } from "../models/mantener-asiento-request"
import { fechaActual } from "shared-tsi"
import { TBancos } from "@configuracion/tbancos/models/tbancos"
import { calcularDH } from "./calcular-dh"

export function mapToAsientoRequest(
    sender: CabeceraMantenerAsiento,
    detalle: DetalleMantenerAsiento[]
): MantenerAsientoRequest {

    const tc = calcularTipoCambio(
        sender.moneda,
        sender.tipcam,
        { tc01: 'tcamb01', tc02: 'tcamb02' }
    )

    return {
        cabecera: {
            ...sender,
            ...tc,
        },
        detalle
    }
}

export function mapToCuentaPrederminada (sender: CabeceraMantenerAsiento, count:number, banco:TBancos, totales:any):DetalleMantenerAsiento[] {
    const {cuentacon, moneda, descri} = banco
    const { diferencia01, diferencia02} = totales
    const dh = calcularDH(moneda, diferencia01, diferencia02)
    const importe = sender.moneda == 'PEN' ? Math.abs(diferencia01) : Math.abs(diferencia02)
    
    const tc = calcularTipoCambio(
        moneda,
        sender.tipcam,
        { tc01: 'tcambio01', tc02: 'tcambio02' }
    )

    const tcHeader = calcularTipoCambio(
        sender.moneda,
        sender.tipcam,
        { tc01: 'tcambio01', tc02: 'tcambio02' }
    )

    const impor01 = Math.abs(importe * tcHeader['tcambio01'])
    const impor02 = Math.abs(importe * tcHeader['tcambio02'])
    return [{
        item: count + 1,
        concep: descri,
        cuenta: cuentacon,
        disabledCuenta: true,
        fecha: fechaActual,
        dh: dh,
        debe01: dh == 'D' ? impor01 : 0,
        debe02: dh == 'D' ? impor02 : 0,
        haber: dh == 'H' ? importe : 0,
        haber01: dh == 'H' ? impor01 : 0,
        haber02: dh == 'H' ? impor02 : 0,
        moneda,
        importe: moneda == 'PEN' ? impor01 : impor02,
        impor01,
        impor02,
        tcambio: sender.tipcam,
        ...tc,
        numero: sender.referencia
    }]
}