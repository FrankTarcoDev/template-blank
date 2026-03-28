import { DropdownOption } from "ng-components-tsi";
import { PERMISOS } from "shared-tsi";
import { VentasFacturaGuiaResponse } from "../models/ventas-factura-guia-response.model";

const SITUACIONES = {
  'EMITIDA': 'J',
  'APROBADA': 'C',
  'CTA_CTE': 'F'
}

const situacionesAnular = [SITUACIONES.EMITIDA, SITUACIONES.APROBADA, SITUACIONES.CTA_CTE]

const situacFeEnviar = [null, 0, 2]
const situacFeEliminar = [null, 0]

export interface VentasFacturaGuiaFunciones {
  imprimir: (row: VentasFacturaGuiaResponse) => void
  anular: (row: VentasFacturaGuiaResponse) => void
  eliminar: (row: VentasFacturaGuiaResponse) => void
  enviarSunat: (row: VentasFacturaGuiaResponse) => void
  enviarCorreo: (row: VentasFacturaGuiaResponse) => void
  descargarXML: (row: VentasFacturaGuiaResponse) => void
  descargarCDR: (row: VentasFacturaGuiaResponse) => void
  descargarPDF: (row: VentasFacturaGuiaResponse) => void
  gestionCobranza: (row: VentasFacturaGuiaResponse) => void
  estadoCuenta: (row: VentasFacturaGuiaResponse) => void
  trazabilidad: (row: VentasFacturaGuiaResponse) => void
  detalleDocumento: (row: VentasFacturaGuiaResponse) => void
  documentosAdjuntos: (row: VentasFacturaGuiaResponse) => void
  seguimientoDocumento: (row: VentasFacturaGuiaResponse) => void
}

export function opcionesVentasFacturaGuia(row: VentasFacturaGuiaResponse, fns: VentasFacturaGuiaFunciones, isComprobanteVenta: boolean): DropdownOption[] {
  return [
    {
      icon: 'imprimir',
      text: 'Imprimir',
      action: () => fns.imprimir(row)
    },
    {
      icon: 'anular',
      text: 'Anular',
      condition: situacionesAnular.includes(row.situac),
      action: () => fns.anular(row)
    },
    {
      icon: 'eliminar',
      text: 'Eliminar',
      property: PERMISOS.eliminarRegistro,
      condition: row.situac == SITUACIONES.EMITIDA && situacFeEliminar.includes(row.situacfe),
      action: () => fns.eliminar(row)
    },
    {
      icon: 'enviarSunat',
      text: 'Enviar a SUNAT',
      condition: row.situac == SITUACIONES.CTA_CTE && situacFeEnviar.includes(row.situacfe),
      action: () => fns.enviarSunat(row)
    },
    {
      icon: 'imprimir',
      text: 'Acciones',
      condition: row.situacfe != 0 && row.situac == SITUACIONES.CTA_CTE,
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
      condition: isComprobanteVenta,
      action: () => fns.gestionCobranza(row)
    },
    {
      icon: 'lista',
      text: 'Estado de cuenta',
      action: () => fns.estadoCuenta(row)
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