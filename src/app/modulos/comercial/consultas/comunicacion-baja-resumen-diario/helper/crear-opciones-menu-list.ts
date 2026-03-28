import { DropdownOption } from "ng-components-tsi";
import { ComunicacionBajaResponse, ResumenDiarioResponse } from "../models/comunicacion-baja-resumen-diario-response.model";

export interface ComunicacionBajaResumenDiarioFunciones {
  imprimir: (row: ComunicacionBajaResponse | ResumenDiarioResponse) => void
  descargarXML: (row: ComunicacionBajaResponse | ResumenDiarioResponse) => void
  descargarCDR: (row: ComunicacionBajaResponse | ResumenDiarioResponse) => void
  detalleDocumento: (row: ComunicacionBajaResponse | ResumenDiarioResponse) => void
}

export function opcionesComunicacionBajaResumenDiario(row: ComunicacionBajaResponse | ResumenDiarioResponse, fns: ComunicacionBajaResumenDiarioFunciones, isResumen: boolean): DropdownOption[] {
  return [
    {
      icon: 'imprimir',
      text: 'Imprimir',
      condition: isResumen,
      action: () => fns.imprimir(row)
    },
    {
      icon: 'descargar',
      text: 'Descargar XML',
      action: () => fns.descargarXML(row)
    },
    {
      icon: 'descargar',
      text: 'Descargar CDR',
      action: () => fns.descargarCDR(row)
    },
    {
      icon: 'trazabilidad',
      text: 'Ver detalle',
      action: () => fns.detalleDocumento(row)
    }
  ]
}