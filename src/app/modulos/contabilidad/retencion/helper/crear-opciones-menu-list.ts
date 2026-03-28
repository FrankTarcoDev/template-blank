import { DropdownOption } from "ng-components-tsi";
import { PERMISOS } from "shared-tsi";
import { SITUACIONES } from "@shared/utils/general/constantes-contabilidad";
import { RetencionResponse } from "../models/retencion-response";
import { estadosFacturacionElectronica } from "@shared/utils/general/render-table";

const asientoModificable = [SITUACIONES.LIBRE, SITUACIONES.EN_PROCESO]

export interface RetencionFunciones {
  descontabilizar: (row: RetencionResponse) => void;
  contabilizar: (row: RetencionResponse) => void;
  modificar: (row: RetencionResponse) => void;
  anular: (row: RetencionResponse) => void;
  imprimirContabilizado: (row: RetencionResponse) => void;
  imprimirConstancia: (row: RetencionResponse) => void;
  updateCDR: (row: RetencionResponse) => void;
  sendSunat: (row: RetencionResponse) => void;
  downloadXML: (row: RetencionResponse) => void;
  downloadCDR: (row: RetencionResponse) => void;
  downloadPDF: (row: RetencionResponse) => void;
}

export function opcionesRetenciones(row: RetencionResponse, fns: RetencionFunciones): DropdownOption[] {
  const modificable = asientoModificable.includes(row.situac) && !row.doccaja
  const constanciaImprimible = row.situac == SITUACIONES.CONTABILIZADO && row.situacfe == estadosFacturacionElectronica.NO_ENVIADO
  const accionesFacturacion = [estadosFacturacionElectronica.ACEPTADO, estadosFacturacionElectronica.RECHAZADO]
  return [
    {
      icon: 'editar',
      text: 'Descontabilizar',
      property: PERMISOS.descontabilizarAsiento,
      condition: row.situac == SITUACIONES.CONTABILIZADO && !row.doccaja && row.situacfe != estadosFacturacionElectronica.ACEPTADO,
      action: () => fns.descontabilizar(row)
    },

    {
      icon: 'marcar',
      text: 'Contabilizar',
      property: PERMISOS.contabilizarAsiento,
      condition: modificable,
      action: () => fns.contabilizar(row)
    },

    {
      icon: 'editar',
      text: 'Modificar',
      condition: modificable,
      action: () => fns.modificar(row)
    },

    {
      icon: 'anular',
      text: 'Anular',
      condition: modificable,
      action: () => fns.anular(row)
    },

    {
      icon: 'imprimir',
      text: 'Imprimir asiento contabilizado',
      condition: row.situac == SITUACIONES.CONTABILIZADO,
      action: () => fns.imprimirContabilizado(row)
    },

    {
      icon: 'imprimir',
      text: 'Imprimir constancia',
      condition: row.situac == SITUACIONES.CONTABILIZADO || constanciaImprimible,
      action: () => fns.imprimirConstancia(row)
    },
    {
      icon: 'enviarSunat',
      text: 'Actualizar CDR',
      condition: row.situac == SITUACIONES.CONTABILIZADO,
      action: () => fns.updateCDR(row)
    },

    {
      icon: 'enviarSunat',
      text: 'Enviar a SUNAT',
      condition: row.situac == SITUACIONES.CONTABILIZADO && (row.situacfe == estadosFacturacionElectronica.NO_ENVIADO || row.situacfe == estadosFacturacionElectronica.RECHAZADO),
      action: () => fns.sendSunat(row)
    },

    {
      icon: 'trazabilidad',
      text: 'Acciones',
      condition: accionesFacturacion.includes(row.situacfe),
      submenu: [
        {
          icon: 'descargar',
          text: 'Descargar XML',
          action: () => fns.downloadXML(row)
        },
        {
          icon: 'descargar',
          text: 'Descargar CDR',
          action: () => fns.downloadCDR(row)
        },
        {
          icon: 'descargar',
          text: 'Descargar PDF',
          action: () => fns.downloadPDF(row)
        }
      ]
    },
  ]
}