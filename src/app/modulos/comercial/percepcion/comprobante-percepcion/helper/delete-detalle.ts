import { WritableSignal } from "@angular/core"
import { reiniciarIndices } from "@shared/modulos/comercial-logistica/utils/funciones"
import { DetallePercepcion } from "../models/comprobante-pecepcion.model"

export function deleteDetalleComprobantePercepcion(selected: WritableSignal<Number[]>, detalle: WritableSignal<DetallePercepcion[]>) {
  const toDelete = new Set(selected())
  detalle.update((olddata) => {
    const newData = olddata.filter((_item, index) => {
      if (toDelete.has(index)) return false
      return true
    })
    reiniciarIndices(newData, 'numite')
    return newData
  })
  selected.set([])
}