import { DropdownOption } from "ng-components-tsi";
import { PERMISOS } from "shared-tsi";
import { GuiaRemisionResponse } from "../models/guia-remision-response.model";

const SITUACIONES = {
  'ANULADA': 'J',
  'FACTURADA': 'C',
  'KARDEX': 'F'
}

const situacionesAnular = [SITUACIONES.ANULADA, SITUACIONES.FACTURADA]
const situacionesEnviar = [SITUACIONES.FACTURADA, SITUACIONES.KARDEX]

const situacFeEnviar = [null, 0, 2]
const situacFeEliminar = [null, 0]

export interface GuiaRemisionFunciones {
  imprimir: (row: GuiaRemisionResponse) => void
  anular: (row: GuiaRemisionResponse) => void
  eliminar: (row: GuiaRemisionResponse) => void
  enviarSunat: (row: GuiaRemisionResponse) => void
  descargarXML: (row: GuiaRemisionResponse) => void
  descargarCDR: (row: GuiaRemisionResponse) => void
  trazabilidad: (row: GuiaRemisionResponse) => void
  detalleDocumento: (row: GuiaRemisionResponse) => void
  documentosAdjuntos: (row: GuiaRemisionResponse) => void
  seguimientoDocumento: (row: GuiaRemisionResponse) => void
}

export function opcionesGuiaRemision(row: GuiaRemisionResponse, fns: GuiaRemisionFunciones, isGuiaRemision: boolean): DropdownOption[] {
  return [
    {
      icon: 'imprimir',
      text: 'Imprimir',
      action: () => fns.imprimir(row)
    },
    {
      icon: 'anular',
      text: 'Anular',
      property: PERMISOS.anularGuiaRemision,
      condition: !situacionesAnular.includes(row.situac),
      action: () => fns.anular(row)
    },
    {
      icon: 'eliminar',
      text: 'Eliminar',
      condition: row.situac == SITUACIONES.ANULADA && situacFeEliminar.includes(row.situacfe),
      action: () => fns.eliminar(row)
    },
    {
      icon: 'enviarSunat',
      text: 'Enviar a SUNAT',
      condition: situacionesEnviar.includes(row.situac) && situacFeEnviar.includes(row.situacfe),
      action: () => fns.enviarSunat(row)
    },
    {
      icon: 'descargar',
      text: 'Descargar XML',
      condition: isGuiaRemision ? row.situacfe != 0 : row.situacfe == 1,
      action: () => fns.descargarXML(row)
    },
    {
      icon: 'descargar',
      text: 'Descargar CDR',
      condition: isGuiaRemision ? row.situacfe != 0 : row.situacfe == 1,
      action: () => fns.descargarCDR(row)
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
      condition: isGuiaRemision,
      action: () => fns.seguimientoDocumento(row)
    }
  ]
}