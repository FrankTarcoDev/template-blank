import { DecimalPipe } from "@angular/common";
import { WritableSignal } from "@angular/core";
import { DropdownOption } from "ng-components-tsi";
import { cleanNumber } from "shared-tsi";
import { DetalleDocumentosCab } from "@shared/models/comercial-logistica/models-comercial-logistica.model";
import { createMockMaterial } from "./mock-data";
import { opcionesMenuDetalle } from "./configuracion";

export function calcularTotal(
  cantidad: number | string,
  preuni: number | string,
  pordes1: number | string,
  pordes2: number | string,
  pordes3: number | string,
  pordes4: number | string
) {
  let valorTotal = cleanNumber(cantidad) * cleanNumber(preuni);
  valorTotal *= (100 - cleanNumber(pordes1)) / 100;
  valorTotal *= (100 - cleanNumber(pordes2)) / 100;
  valorTotal *= (100 - cleanNumber(pordes3)) / 100;
  valorTotal *= (100 - cleanNumber(pordes4)) / 100;
  return valorTotal;
}

export function formatearCamposDecimales(data: DetalleDocumentosCab[], pipe: DecimalPipe, construirFormatCantidad: string, construirFormatPrecio: string) {
  return data.map((item) => ({
    ...item,
    cantid: pipe.transform(
      cleanNumber(item.cantid),
      construirFormatCantidad
    ),
    preuni: pipe.transform(
      cleanNumber(item.preuni),
      construirFormatPrecio
    ),
    pordes1: pipe.transform(cleanNumber(item.pordes1), '1.2-2'),
    pordes2: pipe.transform(cleanNumber(item.pordes2), '1.2-2'),
    pordes3: pipe.transform(cleanNumber(item.pordes3), '1.2-2'),
    pordes4: pipe.transform(cleanNumber(item.pordes4), '1.2-2'),
    total: pipe.transform(cleanNumber(item.total), '1.2-2'),
    tipcam: pipe.transform(cleanNumber(item.tipcam), '1.3-3'),
    costo: pipe.transform(cleanNumber(item.costo), '1.2-2'),
    undmed: item.undmed ?? item.codund
  }))
}

export function reiniciarIndices(data: any[], key?: string) {
  data.forEach((element, index) => {
    element[key ?? 'positi'] = index + 1;
  })
}

export function reiniciarMateriales<T extends { materiales?: any[], clases?: any[] }>(item: T): T {
  const materiales = item.materiales ?? []
  const reales = materiales.filter(m => !m.isMock)
  const mocks = materiales.filter(m => m.isMock)
  const mockFinal = mocks.length > 0 ? [mocks[mocks.length - 1]] : [createMockMaterial()]
  const materialesCombinados = [...reales, ...mockFinal]
  reiniciarIndices(materialesCombinados, 'positi')
  return {
    ...item, materiales: materialesCombinados, codClase: item.clases.find(element => 'codigo' in element)?.codigo || '1'
  }
}

export function actualizarCampoEnSignal<T>(
  signalData: WritableSignal<T[]>,
  matchKey: keyof T,
  matchValue: any,
  updateKey: keyof T,
  newValue: any
): void {
  signalData.update((olddata) => {
    return olddata.map((item) =>
      item[matchKey] == matchValue ? { ...item, [updateKey]: newValue } : item
    )
  })
}

export function actualizarCampoEnSignalEnMaterial<T, U>(
  signalData: WritableSignal<T[]>,
  parentKey: keyof T,
  parentValue: any,
  materialKey: keyof U,
  materialValue: any,
  campoActualizar: keyof U,
  nuevoValor: any,
  onParentUpdated?: (row: T) => void
) {
  signalData.update(lista => {
    return lista.map((item: any) => {
      if (item[parentKey] != parentValue) return item
      const newMaterials = (item.materiales || []).map((mat: any) =>
        mat[materialKey] == materialValue ? { ...mat, [campoActualizar]: nuevoValor } : mat)
      const updatedRow = { ...item, materiales: newMaterials }
      if (onParentUpdated) onParentUpdated(updatedRow)
      return updatedRow
    })
  })
}

export function syncTipinvMock(detalle: DetalleDocumentosCab[], tipinv: number): DetalleDocumentosCab[] {
  return detalle.map((item, i) => i == detalle.length - 1 ? { ...item, tipinv } : item)
}

export function syncCodalmMock(detalle: DetalleDocumentosCab[], codalm: number): DetalleDocumentosCab[] {
  return detalle.map((item, i) => i == detalle.length - 1 ? { ...item, codalm } : item)
}

export function syncTipinvMockMaterial(materiales: any[], tipinv: number): any[] {
  if (!materiales?.length) return materiales
  const last = materiales.at(-1)
  if (last?.tipinv === tipinv) return materiales
  return materiales.map((item, i) => i == materiales.length - 1 ? { ...item, tipinv } : item)
}


export function generarOpcionesMenuDetalle(
  actions: Array<() => void>
): DropdownOption[] {
  if (actions.length != opcionesMenuDetalle.length) {
    throw new Error(
      'El número de acciones no coincide con el número de opciones'
    )
  }
  return opcionesMenuDetalle.map((item, index) => ({
    ...item,
    action: actions[index] ?? (() => null)
  }))
}

export function extraerHora(fecha: string) {
  if (!fecha) return null
  const match = fecha.match(/\b\d{2}:\d{2}/)
  return match ? match[0] : null
}

export function diferenciaDias(f1: string, f2: string): number {
  if (!f1 || !f2) return 0

  const d1 = new Date(f1)
  const d2 = new Date(f2)

  if (isNaN(d1.getTime()) || isNaN(d2.getTime())) return 0

  d1.setHours(0, 0, 0, 0)
  d2.setHours(0, 0, 0, 0)

  const diffMs = d2.getTime() - d1.getTime()
  return Math.round(diffMs / (1000 * 60 * 60 * 24))
}

export function agregarDias(fecha: string, dias: number): string {
  if (!fecha) return null
  const [yyyy, mm, dd] = fecha.split('-').map(Number)
  const d = new Date(yyyy, mm - 1, dd)
  d.setDate(d.getDate() + dias)

  const newYYYY = d.getFullYear()
  const newMM = String(d.getMonth() + 1).padStart(2, "0")
  const newDD = String(d.getDate()).padStart(2, "0")

  return `${newYYYY}-${newMM}-${newDD}`
}

export function createArrayDireccion(direc1: string, direc2: string): string[] {
  return [direc1, direc2].filter(dir => dir?.trim())
}