import { WritableSignal } from "@angular/core"
import { calcularTotal } from "../utils/funciones"
import { cleanNumber, formatNumber } from "shared-tsi"
import { DetalleDocumentosCab } from "@shared/models/comercial-logistica/models-comercial-logistica.model"

export function calcularComercialLogistica(data: WritableSignal<DetalleDocumentosCab[]>, row: any) {
    data.update((olddata) =>
        olddata.map((element) => {
            if (element.positi == row.positi) {
                element.total = calcularTotal(
                    element.cantid,
                    element.preuni,
                    element.pordes1,
                    element.pordes2,
                    element.pordes3,
                    element.pordes4
                )
            }
            return element
        })
    )
}

export function blurDescuentos(data: WritableSignal<DetalleDocumentosCab[]>, row: any, decimalPipe: any) {
    data.update((olddata) => {
        olddata.forEach((element) => {
            if (element.positi == row.positi) {
                if (cleanNumber(element.pordes1) > 100)
                    element.pordes1 = formatNumber(decimalPipe, 100);
                if (cleanNumber(element.pordes1) < 0)
                    element.pordes1 = formatNumber(decimalPipe, 0)
                if (cleanNumber(element.pordes2) > 100)
                    element.pordes2 = formatNumber(decimalPipe, 100)
                if (cleanNumber(element.pordes2) < 0)
                    element.pordes2 = formatNumber(decimalPipe, 0)
                if (cleanNumber(element.pordes3) > 100)
                    element.pordes3 = formatNumber(decimalPipe, 100)
                if (cleanNumber(element.pordes3) < 0)
                    element.pordes3 = formatNumber(decimalPipe, 0)
                if (cleanNumber(element.pordes4) > 100)
                    element.pordes4 = formatNumber(decimalPipe, 100)
                if (cleanNumber(element.pordes4) < 0)
                    element.pordes4 = formatNumber(decimalPipe, 0)

                element.total = calcularTotal(
                    element.cantid,
                    element.preuni,
                    element.pordes1,
                    element.pordes2,
                    element.pordes3,
                    element.pordes4
                )
            }
        })
        return olddata
    })
}

export function blurCantidad(data: WritableSignal<DetalleDocumentosCab[]>, row: any, calcular: boolean, decimalPipe: any, factores: any, isPieza: boolean = false) {
    data.update((olddata) => {
        olddata.forEach((item) => {
            if (item.positi == row.positi) {
                let pieza = item.piezas
                if (isPieza) {
                    pieza = item.pieza
                }
                const valor = calcular
                    ? calcularLargoPieza(item.largo, pieza)
                    : cleanNumber(pieza)
                item.cantid = formatNumber(decimalPipe, valor, factores.pipeCantidad)
            }
        })
        return olddata
    })
}

export function blurCantidadMaterial(
    detalle: WritableSignal<DetalleDocumentosCab[]>,
    row: DetalleDocumentosCab,
    material: any,
    calcular: boolean,
    decimalPipe: any,
    pipeCantidad: any
) {
    detalle.update(olddata => {
        olddata.forEach(item => {
            if (item.positi != row.positi) return
            if (!item.materiales) return
            item.materiales.forEach(m => {
                if (m.positi != material.positi) return
                const valor = calcular
                    ? calcularLargoPieza(m.largo, m.piezas)
                    : cleanNumber(m.piezas)
                m.cantid = formatNumber(decimalPipe, valor, pipeCantidad)
            })
        })
        return olddata
    })
}

export function calcularLargoPieza(largo: string | number, piezas: string | number) {
    const largoFormat = cleanNumber(largo)
    const piezaFormat = cleanNumber(piezas)
    return largoFormat * piezaFormat
}