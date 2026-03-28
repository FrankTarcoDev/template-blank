import { filtrarUnicosPorClave } from "shared-tsi"
import { DocumentoRelacion } from "../models/documentos-cab-auxiliares.model"
import { DocumentosCab } from "../models/documento-cab.model"
import { WritableSignal } from "@angular/core"
import { DecimalPipe } from "@angular/common"
import { formatearCamposDecimales, reiniciarIndices } from "./funciones"
import { mockItems } from "./mock-data"
import { DetalleDocumentosCab } from "@shared/models/comercial-logistica/models-comercial-logistica.model"
import { processClasesDetalle } from "@shared/modals/comercial-logistica/features/md-clases-detalle/utils/funciones"
import { ClaseDetalle } from "@shared/modals/comercial-logistica/features/md-clases-detalle/models/clase-detalle.model"

export function generateDocRelation(detalle: DetalleDocumentosCab[]) {
  const relacionUnique = filtrarUnicosPorClave(detalle, 'numint')
  const relacionArray: DocumentoRelacion[] = relacionUnique.map(item => {
    const { numint, serie, numero, femisi, tipdoc } = item
    const relacion: DocumentoRelacion = {
      numintre: numint,
      seriesre: serie,
      numdocre: numero,
      femisire: femisi,
      tipdocre: tipdoc
    }
    return relacion
  })
  return relacionArray
}

export function procesarDataDesdeDocPadre(result: DocumentosCab, detalle: WritableSignal<DetalleDocumentosCab[]>, decimalPipe: DecimalPipe, factores: { pipeCantidad?: string; pipePrecio?: string }, clasesDetalle?: ClaseDetalle[]) {
  const detallePendienteConTipdoc = (result.detallePendiente ?? []).map(item => ({ ...item, tipdoc: result.tipdoc, serie: result.serie, numero: result.numero, femisi: result.femisi }))
  let newArray = [...detallePendienteConTipdoc, ...mockItems]
  newArray = newArray.map(item => ({ ...item, refnumint: item.numint, refnumite: item.numite }))
  newArray = formatearCamposDecimales(newArray, decimalPipe, factores.pipeCantidad, factores.pipePrecio)
  reiniciarIndices(newArray)
  newArray = newArray.map(item => ({ ...item, disabledpiezas: true, disabledpieza: true, disabledlargo: true, ...(clasesDetalle && { clases: processClasesDetalle(item.clases, clasesDetalle) }) }))
  detalle.set(newArray)
  const relation = generateDocRelation(detallePendienteConTipdoc)
  return { result, relation }
}

export function procesarDataDesdeDocPadreOnlyDetalle(result: DetalleDocumentosCab[], detalle: WritableSignal<DetalleDocumentosCab[]>, decimalPipe: DecimalPipe, factores: { pipeCantidad?: string; pipePrecio?: string }) {
  let newArray = [...result, ...mockItems]
  newArray = newArray.map(item => ({ ...item, refnumint: item.numint, refnumite: item.numite }))
  newArray = formatearCamposDecimales(newArray, decimalPipe, factores.pipeCantidad, factores.pipePrecio)
  reiniciarIndices(newArray)
  newArray = newArray.map(item => ({ ...item, disabledpiezas: true, disabledpieza: true, disabledlargo: true }))
  detalle.set(newArray)
  const relation = generateDocRelation(result)
  return { relation }
}

export function procesarDataDesdeDocOrigen(result: DocumentosCab, detalle: WritableSignal<DetalleDocumentosCab[]>, decimalPipe: DecimalPipe, factores: { pipeCantidad?: string; pipePrecio?: string }, clasesDetalle?: ClaseDetalle[]) {
  const detallePendienteConTipdoc = (result.detallePendiente ?? []).map(item => ({ ...item, tipdoc: result.tipdoc, serie: result.serie, numero: result.numero, femisi: result.femisi }))
  let newArray = [...detallePendienteConTipdoc, ...mockItems]
  newArray = formatearCamposDecimales(newArray, decimalPipe, factores.pipeCantidad, factores.pipePrecio)
  reiniciarIndices(newArray)
  newArray = newArray.map(item => ({ ...item, disabledpiezas: true, disabledpieza: true, disabledlargo: true, ...(clasesDetalle && { clases: processClasesDetalle(item.clases, clasesDetalle) }) }))
  detalle.set(newArray)
  const relation = generateDocRelation(detallePendienteConTipdoc)
  return { result, relation }
}