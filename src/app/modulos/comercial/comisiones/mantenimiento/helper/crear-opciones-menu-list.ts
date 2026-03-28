import { DropdownOption } from "ng-components-tsi";
import { ComisionesMensualesVendedorResponse } from "../models/comisiones-mensuales-vendedor-response.model";

export interface ComisionesMensualesVendedorFunciones {
  imprimir: (row: ComisionesMensualesVendedorResponse) => void
  cambiarVendedor: (row: ComisionesMensualesVendedorResponse) => void
  trazabilidad: (row: ComisionesMensualesVendedorResponse) => void
  detalleDocumento: (row: ComisionesMensualesVendedorResponse) => void
}

export function opcionesComisionesMensualesVendedor(row: ComisionesMensualesVendedorResponse, fns: ComisionesMensualesVendedorFunciones): DropdownOption[] {
  return [
    {
      icon: 'imprimir',
      text: 'Imprimir',
      action: () => fns.imprimir(row)
    },
    {
      icon: 'refresh',
      text: 'Cambiar vendedor',
      action: () => fns.cambiarVendedor(row)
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
    }
  ]
}