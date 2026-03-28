import { WritableSignal } from "@angular/core"
import { DetallePercepcion } from "../models/comprobante-pecepcion.model"

export function calcularComprobantePercepcion(data: WritableSignal<DetallePercepcion[]>, row: any) {
    data.update((olddata) =>
        olddata.map((element) => {
            if (element.positi == row.positi) {
                actualizarCalculos(element)
            }
            return element
        })
    )
}

export function actualizarCalculos(row: any): void {
    const pago = row.pago
    const porper = row.porper
    const tipcam = row.tipcam
    const moneda = row.moneda

    const redondear = (valor: number): number => {
        return Math.round(valor * 100) / 100
    }

    if (moneda == 'PEN') {
        row.pago01 = redondear(pago)
        row.pago02 = redondear(pago / tipcam)
    } else {
        row.pago02 = redondear(pago)
        row.pago01 = redondear(pago * tipcam)
    }

    if (porper > 0) {
        const percepcion = redondear(pago * (porper / 100))
        row.percepcion = percepcion

        if (moneda === 'PEN') {
            row.percepcion01 = percepcion
            row.percepcion02 = redondear(percepcion / tipcam)
        } else {
            row.percepcion02 = percepcion
            row.percepcion01 = redondear(percepcion * tipcam)
        }
    } else {
        row.percepcion = 0
        row.percepcion01 = 0
        row.percepcion02 = 0
    }
}