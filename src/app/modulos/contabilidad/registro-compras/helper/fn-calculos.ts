import { WritableSignal } from "@angular/core"
import { cleanNumber, formatDecimal, formatFloat } from "shared-tsi"
import { DocumentoRegistroCompras } from "../models/registro-compras-request"
import { LOGICA_RETENCION, TDOCUMENTOS } from "../utils/constantes"


const calcularIgvRegistroCompras = (valorTotal:number,igv:number) => {

    if(igv == 0) return 0
    const baseImponible = valorTotal / ( 1 + (igv / 100))
    return (valorTotal - baseImponible)

}

const calcularIgvHonorarios = (valorTotal:number,igv:number) => {
    const calculo = valorTotal * igv / 100
    return calculo
}


function _updateMontos(base: number, key: string, sender:WritableSignal<DocumentoRegistroCompras>) {
    const tc01 = cleanNumber(sender().tipcam01)
    const tc02 = cleanNumber(sender().tipcam02)
    const careBase = formatFloat(base)
    const v01 = formatDecimal(careBase * tc01)
    const v02 = formatDecimal(careBase * tc02)

    sender.update(curr => ({
      ...curr,
      [key]: formatDecimal(base),
      [`${key}01`]: v01,
      [`${key}02`]: v02
    }))
  }

  export function addDecimalHelper(data:WritableSignal<DocumentoRegistroCompras>, type?: string) {
    const isTotal = !type
    const sender = data()
    if (!isTotal) {
      const base = cleanNumber(sender[type])
      _updateMontos(base, type, data)
      return
    }

    const importe = cleanNumber(sender.importe)
    const esHonorario = LOGICA_RETENCION.includes(sender.tdocum as TDOCUMENTOS)
    const igv = esHonorario ? calcularIgvHonorarios(importe, (sender.factor ?? 0)) : calcularIgvRegistroCompras(importe, (sender.factor ?? 0))
    const baseImp = igv == 0 && !esHonorario ? 0 : importe - igv
    const noGravado = igv == 0 && !esHonorario ? importe : 0

    _updateMontos(importe, 'importe', data)
    _updateMontos(igv, 'igv', data)
    _updateMontos(baseImp, 'base', data)
    _updateMontos(noGravado, 'nogravado', data)

    data.update(curr => ({
      ...curr,
      igv: formatDecimal(igv),
      base: formatDecimal(baseImp),
      nogravado: formatDecimal(noGravado)
    }))
  }

  export function addInitDecimalHelper(data:WritableSignal<DocumentoRegistroCompras>) {
    const {importe, igv, base, nogravado, isc, otrtri, icbper} = data()
    _updateMontos(Number(importe), 'importe', data)
    _updateMontos(Number(igv), 'igv', data)
    _updateMontos(Number(base), 'base', data)
    _updateMontos(Number(nogravado), 'nogravado', data)
    _updateMontos(Number(isc), 'isc', data)
    _updateMontos(Number(otrtri), 'otrtri', data)
    _updateMontos(Number(icbper), 'icbper', data)

  }