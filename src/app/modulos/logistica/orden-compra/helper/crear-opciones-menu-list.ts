import { DropdownOption } from "ng-components-tsi";
import { PERMISOS } from "shared-tsi";
import { OrdenCompraResponse } from "../models/orden-compra-response.model";

export const SITUACIONES_ORDEN_COMPRA = {
  'EMITIDA': 'A',
  'VISADA': 'B',
  'PARCIALMENTE_ATENDIDA': 'G',
  'ATENDIDA_COMPLETAMENTE': 'H'
}

export const ESTADOS = {
  'APROBADO': 'B'
}

const situacionesAnular = [SITUACIONES_ORDEN_COMPRA.EMITIDA, SITUACIONES_ORDEN_COMPRA.VISADA, SITUACIONES_ORDEN_COMPRA.ATENDIDA_COMPLETAMENTE]
const situacionesImprimirSaldos = [SITUACIONES_ORDEN_COMPRA.VISADA, SITUACIONES_ORDEN_COMPRA.PARCIALMENTE_ATENDIDA, SITUACIONES_ORDEN_COMPRA.ATENDIDA_COMPLETAMENTE]
const situacionesCerrar = [SITUACIONES_ORDEN_COMPRA.EMITIDA, SITUACIONES_ORDEN_COMPRA.VISADA, SITUACIONES_ORDEN_COMPRA.PARCIALMENTE_ATENDIDA]

export interface OrdenCompraFunciones {
  imprimir: (row: OrdenCompraResponse) => void
  imprimirSaldos: (row: OrdenCompraResponse) => void
  modificar: (row: OrdenCompraResponse) => void
  visar: (row: OrdenCompraResponse) => void
  aprobar: (row: OrdenCompraResponse) => void
  anular: (row: OrdenCompraResponse) => void
  cerrar: (row: OrdenCompraResponse) => void
  enviarCorreo: (row: OrdenCompraResponse) => void
  trazabilidad: (row: OrdenCompraResponse) => void
  detalleDocumento: (row: OrdenCompraResponse) => void
  documentosAdjuntos: (row: OrdenCompraResponse) => void
}

export function opcionesOrdenCompra(row: OrdenCompraResponse, fns: OrdenCompraFunciones): DropdownOption[] {
  return [
    {
      icon: 'imprimir',
      text: 'Imprimir',
      condition: situacionesImprimirSaldos.includes(row.situac),
      submenu: [
        {
          icon: 'imprimir',
          text: 'Imprimir',
          action: () => fns.imprimir(row)
        },
        {
          icon: 'imprimir',
          text: 'Imprimir saldos',
          action: () => fns.imprimirSaldos(row)
        }
      ]
    },
    {
      icon: 'imprimir',
      text: 'Imprimir',
      condition: !situacionesImprimirSaldos.includes(row.situac),
      action: () => fns.imprimir(row)
    },
    {
      icon: 'editar',
      text: 'Modificar',
      condition: row.situac == SITUACIONES_ORDEN_COMPRA.EMITIDA,
      action: () => fns.modificar(row)
    },
    {
      icon: 'visar',
      text: 'Visar',
      condition: row.situac == SITUACIONES_ORDEN_COMPRA.EMITIDA,
      action: () => fns.visar(row)
    },
    {
      icon: 'aprobar',
      text: 'Aprobar/Desaprobar',
      condition: row.situac == SITUACIONES_ORDEN_COMPRA.VISADA && row.situacda != ESTADOS.APROBADO,
      property: PERMISOS.aprobarOrdencompra,
      action: () => fns.aprobar(row)
    },
    {
      icon: 'anular',
      text: 'Anular',
      condition: situacionesAnular.includes(row.situac),
      action: () => fns.anular(row)
    },
    {
      icon: 'imprimir',
      text: 'Cerrar documento',
      property: PERMISOS.cerrarOrdenCompra,
      condition: situacionesCerrar.includes(row.situac),
      action: () => fns.cerrar(row)
    },
    {
      icon: 'correo',
      text: 'Enviar por correo',
      action: () => fns.enviarCorreo(row)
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