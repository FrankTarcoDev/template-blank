import { DropdownOption } from "ng-components-tsi";
import { ProvisionObligacionesResponse } from "../models/provision-obligaciones.response";
import { ESTADOS_PLANILLA_PROVISION, SITUACIONES_PLANILLA } from "@shared/utils/general/constantes-cxc";

export interface ProvisionObligacionesFunciones {
  anular: (row: ProvisionObligacionesResponse) => void;
  modificar: (row: ProvisionObligacionesResponse) => void;
  aprobar: (row: ProvisionObligacionesResponse) => void;
  detalleAprobacion: (row:ProvisionObligacionesResponse) => void;
  imprimir: (row: ProvisionObligacionesResponse) => void;
  adjuntos: (row: ProvisionObligacionesResponse) => void;
}

export function opcionesProvisionObligaciones(row: ProvisionObligacionesResponse, fns: ProvisionObligacionesFunciones): DropdownOption[] {
      return [
        {
          icon: 'anular',
          text: 'Anular',
          condition: row.situac != SITUACIONES_PLANILLA.ANULADA,
          action: () => fns.anular(row)
        },

        {
          icon: 'editar',
          text: 'Modificar',
          condition: row.situac == SITUACIONES_PLANILLA.EMITIDA,
          action: () => fns.modificar(row)
        },

        {
          icon: 'aprobar',
          text: 'Aprobar/Desaprobar',
          condition: row.situac == SITUACIONES_PLANILLA.EMITIDA && row.situacda == ESTADOS_PLANILLA_PROVISION.EN_ESPERA,
          action: () => fns.aprobar(row)
        },

        {
          icon: 'comentario',
          text: 'Detalle de aprobación',
          condition: row.situacda == ESTADOS_PLANILLA_PROVISION.APROBADO,
          action: () => fns.detalleAprobacion(row)
        },

        {
          icon: 'imprimir',
          text: 'Imprimir planilla',
          action: () => fns.imprimir(row)
        },

        {
          icon: 'trazabilidad',
          text: 'Documentos adjuntos',
          action: () => fns.adjuntos(row)
        },
      ]
    }