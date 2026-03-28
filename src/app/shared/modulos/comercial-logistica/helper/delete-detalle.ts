import { WritableSignal } from "@angular/core"
import { reiniciarIndices } from "../utils/funciones"
import { DetalleDocumentosCab } from "@shared/models/comercial-logistica/models-comercial-logistica.model"

export function deleteDetalleComercialLogistica(selected: WritableSignal<Number[]>, detalle: WritableSignal<DetalleDocumentosCab[]>) {
  const toDelete = new Set(selected())
  detalle.update((olddata) => {
    const newData = olddata.filter((_item, index) => {
      if (toDelete.has(index)) return false
      return true
    })
    reiniciarIndices(newData)
    return newData
  })
  selected.set([])
}

export function deleteMaterialesComercialLogistica(
  selected: WritableSignal<number[]>,
  detalle: WritableSignal<DetalleDocumentosCab[]>,
  rowIndex: WritableSignal<number>,
  selectedRowSignal: WritableSignal<DetalleDocumentosCab | null>
) {
  const toDelete = new Set(selected())
  let updatedRow: DetalleDocumentosCab | null = null
  const currentRowIndex = rowIndex()

  detalle.update(olddata => {
    return olddata.map((item, index) => {
      if (index != currentRowIndex) return item
      const nuevosMateriales = item.materiales.filter((_mat, matIndex) => {
        return !toDelete.has(matIndex)
      })
      reiniciarIndices(nuevosMateriales, "positi")
      updatedRow = { ...item, materiales: nuevosMateriales }
      return updatedRow
    })
  })
  if (updatedRow) {
    selectedRowSignal.set({ ...updatedRow })
  }
  selected.set([])
}
