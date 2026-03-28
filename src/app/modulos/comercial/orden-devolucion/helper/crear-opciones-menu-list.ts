import { DropdownOption } from "ng-components-tsi";
import { PERMISOS } from "shared-tsi";
import { OrdenDevolucionResponse } from "../models/orden-devolucion-response.model";

export const SITUACIONES_ORDEN_DEVOLUCION = {
  'EMITIDA': 'A',
  'VISADA': 'B',
  'PARCIAL': 'G'
}

const ESTADOS_ORDEN_DEVOLUCION = {
  'EN_ESPERA': 'A'
}

const situacionesAnular = [SITUACIONES_ORDEN_DEVOLUCION.EMITIDA, SITUACIONES_ORDEN_DEVOLUCION.VISADA]
const situacionesCerrar = [SITUACIONES_ORDEN_DEVOLUCION.EMITIDA, SITUACIONES_ORDEN_DEVOLUCION.VISADA, SITUACIONES_ORDEN_DEVOLUCION.PARCIAL]

export interface OrdenDevolucionFunciones {
  imprimir: (row: OrdenDevolucionResponse) => void
  estadoCuenta: (row: OrdenDevolucionResponse) => void
  modificar: (row: OrdenDevolucionResponse) => void
  visar: (row: OrdenDevolucionResponse) => void
  aprobar: (row: OrdenDevolucionResponse) => void
  anular: (row: OrdenDevolucionResponse) => void
  cerrar: (row: OrdenDevolucionResponse) => void
  interlocutor: (row: OrdenDevolucionResponse) => void
  trazabilidad: (row: OrdenDevolucionResponse) => void
  detalleDocumento: (row: OrdenDevolucionResponse) => void
  documentosAdjuntos: (row: OrdenDevolucionResponse) => void
  seguimientoDocumento: (row: OrdenDevolucionResponse) => void
}

export function opcionesOrdenDevolucion(row: OrdenDevolucionResponse, fns: OrdenDevolucionFunciones): DropdownOption[] {
  return [
    {
      icon: 'imprimir',
      text: 'Imprimir',
      action: () => fns.imprimir(row)
    },
    {
      icon: 'imprimir',
      text: 'Estado de cuenta',
      action: () => fns.estadoCuenta(row)
    },
    {
      icon: 'editar',
      text: 'Modificar',
      condition: row.situac == SITUACIONES_ORDEN_DEVOLUCION.EMITIDA,
      action: () => fns.modificar(row)
    },
    {
      icon: 'visar',
      text: 'Visar',
      condition: row.situac == SITUACIONES_ORDEN_DEVOLUCION.EMITIDA,
      action: () => fns.visar(row)
    },
    {
      icon: 'check',
      text: 'Aprobar / Desaprobar',
      property: PERMISOS.aprobarOrdendevolucion,
      condition: row.situac == SITUACIONES_ORDEN_DEVOLUCION.VISADA && row.situacda == ESTADOS_ORDEN_DEVOLUCION.EN_ESPERA,
      action: () => fns.aprobar(row)
    },
    {
      icon: 'anular',
      text: 'Anular',
      property: PERMISOS.anularOrdenPedido,
      condition: situacionesAnular.includes(row.situac),
      action: () => fns.anular(row)
    },
    {
      icon: 'imprimir',
      text: 'Cerrar documento',
      property: PERMISOS.cerrarOrdenPedido,
      condition: situacionesCerrar.includes(row.situac),
      action: () => fns.cerrar(row)
    },
    {
      icon: 'usuario',
      text: 'Detalle de interlocutor comercial',
      action: () => fns.interlocutor(row)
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
    },
    {
      icon: 'marcar',
      text: 'Seguimiento documento',
      action: () => fns.seguimientoDocumento(row)
    }
  ]
}
