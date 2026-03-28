import { DropdownOption } from "ng-components-tsi";
import { RequerimientoCompraResponse } from "../models/requerimiento-compra-response.model";

export const SITUACIONES_REQUERIMIENTO_COMPRA = {
  'EMITIDA': 'A',
  'VISADA': 'B'
}

const situacionesAnular = [SITUACIONES_REQUERIMIENTO_COMPRA.EMITIDA, SITUACIONES_REQUERIMIENTO_COMPRA.VISADA]

export interface RequerimientoCompraFunciones {
  imprimir: (row: RequerimientoCompraResponse) => void
  modificar: (row: RequerimientoCompraResponse) => void
  visar: (row: RequerimientoCompraResponse) => void
  anular: (row: RequerimientoCompraResponse) => void
  trazabilidad: (row: RequerimientoCompraResponse) => void
  detalleDocumento: (row: RequerimientoCompraResponse) => void
  documentosAdjuntos: (row: RequerimientoCompraResponse) => void
}

export function opcionesRequerimientoCompra(row: RequerimientoCompraResponse, fns: RequerimientoCompraFunciones): DropdownOption[] {
  return [
    {
      icon: 'imprimir',
      text: 'Imprimir',
      action: () => fns.imprimir(row)
    },
    {
      icon: 'editar',
      text: 'Modificar',
      condition: row.situac == SITUACIONES_REQUERIMIENTO_COMPRA.EMITIDA,
      action: () => fns.modificar(row)
    },
    {
      icon: 'visar',
      text: 'Visar',
      condition: row.situac == SITUACIONES_REQUERIMIENTO_COMPRA.EMITIDA,
      action: () => fns.visar(row)
    },
    {
      icon: 'anular',
      text: 'Anular',
      condition: situacionesAnular.includes(row.situac),
      action: () => fns.anular(row)
    },
    {
      icon: 'trazabilidad',
      text: 'Trazabilidad',
      action: () => fns.trazabilidad(row)
    },
    {
      icon: 'agregar',
      text: 'Detalle documento',
      action: () => fns.detalleDocumento(row)
    },
    {
      icon: 'trazabilidad',
      text: 'Documentos Adjuntos',
      action: () => fns.documentosAdjuntos(row)
    }
  ]
}