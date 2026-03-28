import { DropdownOption } from "ng-components-tsi";
import { ComprobantePercepcionResponse } from "../models/comprobante-percepcion-response.model";

export const SITUACIONES_COMPROBANTE_PERCEPCION = {
  'EMITIDA': 'A',
  'CTA_CTE': 'F'
}

const situacionesAnular = [SITUACIONES_COMPROBANTE_PERCEPCION.EMITIDA, SITUACIONES_COMPROBANTE_PERCEPCION.CTA_CTE]

const situacFeEnviar = [null, 0, 2]

export interface ComprobantePercepcionFunciones {
  imprimir: (row: ComprobantePercepcionResponse) => void
  modificar: (row: ComprobantePercepcionResponse) => void
  enviarCtaCte: (row: ComprobantePercepcionResponse) => void
  anular: (row: ComprobantePercepcionResponse) => void
  enviarSunat: (row: ComprobantePercepcionResponse) => void
  enviarCorreo: (row: ComprobantePercepcionResponse) => void
  actualizarCDR: (row: ComprobantePercepcionResponse) => void
  descargarXML: (row: ComprobantePercepcionResponse) => void
  descargarCDR: (row: ComprobantePercepcionResponse) => void
  descargarPDF: (row: ComprobantePercepcionResponse) => void
  gestionCobranza: (row: ComprobantePercepcionResponse) => void
  trazabilidad: (row: ComprobantePercepcionResponse) => void
  detalleDocumento: (row: ComprobantePercepcionResponse) => void
  documentosAdjuntos: (row: ComprobantePercepcionResponse) => void
  seguimientoDocumento: (row: ComprobantePercepcionResponse) => void
}

export function opcionesComprobantePercepcion(row: ComprobantePercepcionResponse, fns: ComprobantePercepcionFunciones): DropdownOption[] {
  return [
    {
      icon: 'imprimir',
      text: 'Imprimir',
      action: () => fns.imprimir(row)
    },
    {
      icon: 'editar',
      text: 'Modificar',
      condition: row.situac == SITUACIONES_COMPROBANTE_PERCEPCION.EMITIDA,
      action: () => fns.modificar(row)
    },
    {
      icon: 'enviarSunat',
      text: 'Enviar a Cta.Cte.',
      condition: row.situac == SITUACIONES_COMPROBANTE_PERCEPCION.EMITIDA,
      action: () => fns.enviarCtaCte(row)
    },
    {
      icon: 'anular',
      text: 'Anular',
      condition: situacionesAnular.includes(row.situac),
      action: () => fns.anular(row)
    },
    {
      icon: 'enviarSunat',
      text: 'Enviar a SUNAT',
      condition: row.situac == SITUACIONES_COMPROBANTE_PERCEPCION.CTA_CTE && situacFeEnviar.includes(row.situacfe),
      action: () => fns.enviarSunat(row)
    },
    {
      icon: 'enviarSunat',
      text: 'Actualizar CDR',
      condition: row.situacfe != 0 && row.situac == SITUACIONES_COMPROBANTE_PERCEPCION.CTA_CTE,
      action: () => fns.enviarSunat(row)
    },
    {
      icon: 'imprimir',
      text: 'Acciones',
      condition: row.situacfe != 0 && row.situac == SITUACIONES_COMPROBANTE_PERCEPCION.CTA_CTE,
      action: () => null,
      submenu: [
         {
          icon: 'correo',
          text: 'Enviar correo',
          action: () => fns.enviarCorreo(row)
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
          icon: 'descargar',
          text: 'Descargar PDF',
          action: () => fns.descargarPDF(row)
        }
      ]
    },
    {
      icon: 'monedas',
      text: 'Gestión de cobranza',
      action: () => fns.gestionCobranza(row)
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