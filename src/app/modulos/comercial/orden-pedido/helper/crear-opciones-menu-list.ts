import { DropdownOption, IconType } from "ng-components-tsi";
import { PERMISOS } from "shared-tsi";
import { OrdenPedidoResponse } from "../models/orden-pedido-response.model";

export const SITUACIONES_ORDEN_PEDIDO = {
  'EMITIDA': 'A',
  'VISADA': 'B',
  'PARCIAL': 'G',
  'COMPLETA': 'H'
}

const ESTADOS = {
  'EN_ESPERA': 'A'
}

const situacionesAnular = [SITUACIONES_ORDEN_PEDIDO.EMITIDA, SITUACIONES_ORDEN_PEDIDO.VISADA]
const situacionesCerrar = [SITUACIONES_ORDEN_PEDIDO.EMITIDA, SITUACIONES_ORDEN_PEDIDO.VISADA, SITUACIONES_ORDEN_PEDIDO.PARCIAL]
const situacionesImprimirSaldos = [SITUACIONES_ORDEN_PEDIDO.VISADA, SITUACIONES_ORDEN_PEDIDO.PARCIAL, SITUACIONES_ORDEN_PEDIDO.COMPLETA]

export interface OrdenPedidoFunciones {
  imprimir: (row: OrdenPedidoResponse) => void
  imprimirSaldos: (row: OrdenPedidoResponse) => void
  imprimirMateriales: (row: OrdenPedidoResponse) => void
  imprimirMargen: (row: OrdenPedidoResponse) => void
  descargar: (row: OrdenPedidoResponse) => void
  estadoCuenta: (row: OrdenPedidoResponse) => void
  modificar: (row: OrdenPedidoResponse) => void
  visar: (row: OrdenPedidoResponse) => void
  aprobar: (row: OrdenPedidoResponse) => void
  anular: (row: OrdenPedidoResponse) => void
  cerrar: (row: OrdenPedidoResponse) => void
  interlocutor: (row: OrdenPedidoResponse) => void
  trazabilidad: (row: OrdenPedidoResponse) => void
  detalleDocumento: (row: OrdenPedidoResponse) => void
  documentosAdjuntos: (row: OrdenPedidoResponse) => void
  seguimientoDocumento: (row: OrdenPedidoResponse) => void
}

export function opcionesOrdenPedido(
  row: OrdenPedidoResponse,
  fns: OrdenPedidoFunciones,
  factorValida: boolean,
  isOrdenPedido: boolean
): DropdownOption[] {
  const submenuImprimir: DropdownOption[] = [
    {
      icon: 'imprimir' as IconType,
      text: 'Imprimir',
      action: () => fns.imprimir(row)
    },
    {
      icon: 'imprimir' as IconType,
      text: 'Imprimir saldos',
      condition: situacionesImprimirSaldos.includes(row.situac),
      action: () => fns.imprimirSaldos(row)
    },
    {
      icon: 'imprimir' as IconType,
      text: 'Borrador con materiales',
      condition: !isOrdenPedido,
      action: () => fns.imprimirMateriales(row)
    },
    {
      icon: 'imprimir' as IconType,
      text: 'Imprimir con margen de utilidad',
      condition: factorValida,
      action: () => fns.imprimirMargen(row)
    }
  ]

  const imprimirBase = submenuImprimir[0]

  const extras = submenuImprimir
    .slice(1)
    .filter(opt => opt.condition != false && opt.condition != undefined ? opt.condition : opt.condition != false)

  let printOptions: DropdownOption[] = []

  if (extras.length == 0) {
    printOptions = [
      {
        icon: imprimirBase.icon as IconType,
        text: imprimirBase.text,
        action: imprimirBase.action
      }
    ]
  } else {
    printOptions = [
      {
        icon: 'imprimir' as IconType,
        text: 'Imprimir',
        submenu: [imprimirBase, ...extras],
        action: () => null
      }
    ]
  }
  const resto: DropdownOption[] = [
    {
      icon: 'descargar' as IconType,
      text: 'Descargar',
      action: () => fns.descargar(row)
    },
    {
      icon: 'imprimir' as IconType,
      text: 'Estado de cuenta',
      action: () => fns.estadoCuenta(row)
    },
    {
      icon: 'editar' as IconType,
      text: 'Modificar',
      condition: row.situac == SITUACIONES_ORDEN_PEDIDO.EMITIDA,
      action: () => fns.modificar(row)
    },
    {
      icon: 'visar' as IconType,
      text: 'Visar',
      condition: row.situac == SITUACIONES_ORDEN_PEDIDO.EMITIDA,
      action: () => fns.visar(row)
    },
    {
      icon: 'check' as IconType,
      text: 'Aprobar / Desaprobar',
      property: PERMISOS.aprobarOrdenpedido,
      condition: row.situac == SITUACIONES_ORDEN_PEDIDO.VISADA && row.situacda == ESTADOS.EN_ESPERA,
      action: () => fns.aprobar(row)
    },
    {
      icon: 'anular' as IconType,
      text: 'Anular',
      property: PERMISOS.anularOrdenPedido,
      condition: situacionesAnular.includes(row.situac),
      action: () => fns.anular(row)
    },
    {
      icon: 'imprimir' as IconType,
      text: 'Cerrar documento',
      property: PERMISOS.cerrarOrdenPedido,
      condition: situacionesCerrar.includes(row.situac),
      action: () => fns.cerrar(row)
    },
    {
      icon: 'usuario' as IconType,
      text: 'Detalle de interlocutor comercial',
      action: () => fns.interlocutor(row)
    },
    {
      icon: 'trazabilidad' as IconType,
      text: 'Trazabilidad',
      action: () => fns.trazabilidad(row)
    },
    {
      icon: 'agregar' as IconType,
      text: 'Detalle documento',
      action: () => fns.detalleDocumento(row)
    },
    {
      icon: 'trazabilidad' as IconType,
      text: 'Documentos Adjuntos',
      action: () => fns.documentosAdjuntos(row)
    },
    {
      icon: 'marcar' as IconType,
      text: 'Seguimiento documento',
      action: () => fns.seguimientoDocumento(row)
    }
  ]
  return [...printOptions, ...resto].filter(opt => opt.condition != false)
}
