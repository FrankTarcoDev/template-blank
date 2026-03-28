import { DropdownOption } from "ng-components-tsi";
import { PERMISOS } from "shared-tsi";
import { CotizacionResponse } from "../models/cotizacion-response.model";

export const SITUACIONES_COTIZACION = {
  'EMITIDA': 'A',
  'VISADA': 'B',
  'APROBADA': 'O'
}

const situacionesAnular = [SITUACIONES_COTIZACION.EMITIDA, SITUACIONES_COTIZACION.VISADA, SITUACIONES_COTIZACION.APROBADA]
const situacionesCorreo = [SITUACIONES_COTIZACION.VISADA, SITUACIONES_COTIZACION.APROBADA]

export interface CotizacionFunciones {
  imprimir: (row: CotizacionResponse) => void
  imprimirMargen: (row: CotizacionResponse) => void
  descargar: (row: CotizacionResponse) => void
  modificar: (row: CotizacionResponse) => void
  visar: (row: CotizacionResponse) => void
  aprobar: (row: CotizacionResponse) => void
  perdida: (row: CotizacionResponse) => void
  anular: (row: CotizacionResponse) => void
  enviarCorreo: (row: CotizacionResponse) => void
  trazabilidad: (row: CotizacionResponse) => void
  detalleDocumento: (row: CotizacionResponse) => void
  documentosAdjuntos: (row: CotizacionResponse) => void
  seguimientoDocumento: (row: CotizacionResponse) => void
}

export function opcionesCotizacion(row: CotizacionResponse, fns: CotizacionFunciones, factorImpresion: boolean): DropdownOption[] {
  return [
    {
      icon: 'imprimir',
      text: 'Imprimir',
      action: () => fns.imprimir(row)
    },
    {
      icon: 'imprimir',
      text: 'Imprimir con margen de utilidad',
      condition: factorImpresion,
      action: () => fns.imprimirMargen(row)
    },
    {
      icon: 'descargar',
      text: 'Descargar',
      action: () => fns.descargar(row)
    },
    {
      icon: 'editar',
      text: 'Modificar',
      condition: row.situac == SITUACIONES_COTIZACION.EMITIDA,
      action: () => fns.modificar(row)
    },
    {
      icon: 'visar',
      text: 'Visar',
      condition: row.situac == SITUACIONES_COTIZACION.EMITIDA,
      action: () => fns.visar(row)
    },
    {
      icon: 'check',
      text: 'Aprobada por cliente',
      condition: row.situac == SITUACIONES_COTIZACION.VISADA,
      action: () => fns.aprobar(row)
    },
    {
      icon: 'cancelar',
      text: 'Perdida',
      condition: row.situac == SITUACIONES_COTIZACION.VISADA,
      action: () => fns.perdida(row)
    },
    {
      icon: 'anular',
      text: 'Anular',
      property: PERMISOS.anularCotizacion,
      condition: situacionesAnular.includes(row.situac),
      action: () => fns.anular(row)
    },
    {
      icon: 'correo',
      text: 'Enviar por correo',
      condition: situacionesCorreo.includes(row.situac),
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
    },
    {
      icon: 'marcar',
      text: 'Seguimiento documento',
      action: () => fns.seguimientoDocumento(row)
    }
  ]
}