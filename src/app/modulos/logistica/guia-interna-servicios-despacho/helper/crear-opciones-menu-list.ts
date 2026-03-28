import { DropdownOption } from "ng-components-tsi";
import { GuiaInternaServiciosDespachoResponse } from "../models/guia-interna-servicios-despacho-response.model";
import { PERMISOS } from "shared-tsi";

export const SITUACIONES_GUIAS = {
  'EMITIDA': 'A',
  'APROBADO': 'B',
  'KARDEX': 'F'
}

const situacionesAnular = [SITUACIONES_GUIAS.EMITIDA, SITUACIONES_GUIAS.KARDEX]

export interface GuiaInternaServiciosDespachoFunciones {
  imprimir: (row: GuiaInternaServiciosDespachoResponse) => void
  imprimirEtiquetas: (row: GuiaInternaServiciosDespachoResponse) => void
  anular: (row: GuiaInternaServiciosDespachoResponse) => void
  aprobar: (row: GuiaInternaServiciosDespachoResponse) => void
  enviarCorreo: (row: GuiaInternaServiciosDespachoResponse) => void
  enviarKardex: (row: GuiaInternaServiciosDespachoResponse) => void
  manualCostos: (row: GuiaInternaServiciosDespachoResponse) => void
  trazabilidad: (row: GuiaInternaServiciosDespachoResponse) => void
  detalleDocumento: (row: GuiaInternaServiciosDespachoResponse) => void
  documentosAdjuntos: (row: GuiaInternaServiciosDespachoResponse) => void
}

export function opcionesGuiaInternaServiciosDespacho(row: GuiaInternaServiciosDespachoResponse, fns: GuiaInternaServiciosDespachoFunciones, isGuiaInternaServicios: boolean): DropdownOption[] {
  return [
    {
      icon: 'imprimir',
      text: 'Imprimir A4',
      action: () => fns.imprimir(row)
    },
    {
      icon: 'imprimir',
      text: 'Imprimir etiquetas',
      condition: row.situac == SITUACIONES_GUIAS.KARDEX,
      action: () => fns.imprimirEtiquetas(row)
    },
    {
      icon: 'anular',
      text: 'Anular',
      condition: situacionesAnular.includes(row.situac) || (isGuiaInternaServicios && row.situac == SITUACIONES_GUIAS.APROBADO),
      action: () => fns.anular(row)
    },
    {
      icon: 'visar',
      text: 'Aprobar',
      property: PERMISOS.enviarKardexGuiaInterna,
      condition: row.situac == SITUACIONES_GUIAS.EMITIDA && isGuiaInternaServicios,
      action: () => fns.aprobar(row)
    },
    {
      icon: 'correo',
      text: 'Enviar correo',
      condition: isGuiaInternaServicios,
      action: () => fns.enviarCorreo(row)
    },
    {
      icon: 'visar',
      text: 'Enviar al kardex',
      property: PERMISOS.enviarKardexGuiaInterna,
      condition: row.situac == SITUACIONES_GUIAS.EMITIDA && !isGuiaInternaServicios,
      action: () => fns.enviarKardex(row)
    },
    {
      icon: 'refresh',
      text: 'Actualización manual de costos',
      action: () => fns.manualCostos(row)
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