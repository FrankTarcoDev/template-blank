import { DropdownOption } from "ng-components-tsi";
import { TomaInventarioResponse } from "../models/toma-inventario-response.model";

export const SITUACIONES_TOMA_INVENTARIO = {
  'EMITIDA': 'A',
  'KARDEX': 'F',
  'ANULADA': 'J'
}

const situacionesModificar = [SITUACIONES_TOMA_INVENTARIO.EMITIDA, SITUACIONES_TOMA_INVENTARIO.KARDEX]
const situacionesAnular = [SITUACIONES_TOMA_INVENTARIO.EMITIDA, SITUACIONES_TOMA_INVENTARIO.KARDEX]
const situacionesKardex = [SITUACIONES_TOMA_INVENTARIO.KARDEX, SITUACIONES_TOMA_INVENTARIO.ANULADA]

export interface TomaInventarioFunciones {
  imprimir: (row: TomaInventarioResponse) => void
  imprimirTodos: (row: TomaInventarioResponse) => void
  imprimirDiferentes: (row: TomaInventarioResponse) => void
  exportarExcel: (row: TomaInventarioResponse) => void
  modificar: (row: TomaInventarioResponse) => void
  anular: (row: TomaInventarioResponse) => void
  enviarKardex: (row: TomaInventarioResponse) => void
  trazabilidad: (row: TomaInventarioResponse) => void
}

export function opcionesTomaInventario(row: TomaInventarioResponse, fns: TomaInventarioFunciones, isMensual: boolean): DropdownOption[] {
  return [
    {
      icon: 'imprimir',
      text: 'Imprimir',
      action: () => fns.imprimir(row)
    }, {
      icon: 'imprimir',
      text: 'Imprimir con diferencias',
      condition: isMensual,
      action: () => null,
      submenu: [
        {
          icon: 'imprimir',
          text: 'Todos',
          action: () => fns.imprimirTodos(row)
        },
        {
          icon: 'imprimir',
          text: 'Solo los diferentes',
          action: () => fns.imprimirDiferentes(row)
        }
      ]
    },
    {
      icon: 'excel',
      text: 'Exportar Excel',
      action: () => fns.exportarExcel(row)
    },
    {
      icon: 'editar',
      text: 'Modificar',
      condition: situacionesModificar.includes(row.situac),
      action: () => fns.modificar(row)
    },
    {
      icon: 'anular',
      text: 'Anular',
      condition: situacionesAnular.includes(row.situac),
      action: () => fns.anular(row)
    },
    {
      icon: 'visar',
      text: 'Enviar al kardex',
      condition: !situacionesKardex.includes(row.situac),
      action: () => fns.enviarKardex(row)
    },
    {
      icon: 'trazabilidad',
      text: 'Trazabilidad',
      action: () => fns.trazabilidad(row)
    }
  ]
}