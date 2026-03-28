import { DropdownOption } from "ng-components-tsi";
import { FACTORES, PERMISOS, validarVacioAndNull } from "shared-tsi";
import { SITUACIONES_PLANILLA } from "../../../../../shared/utils/general/constantes-cxc";
import { PlanillaCxcResponse } from "../../../planilla-shared/models/planilla-cxc.response";

export interface PlanillaCobranzaFunciones {
  descontabilizar: (row: PlanillaCxcResponse) => void;
  anular: (row: PlanillaCxcResponse) => void;
  modificar: (row: PlanillaCxcResponse) => void;
  imprimirContabilizado: (row: PlanillaCxcResponse) => void;
  imprimirPlanilla: (row: PlanillaCxcResponse) => void;
  imprimirConstancia: (row: PlanillaCxcResponse) => void;
  enviarCorreo: (row: PlanillaCxcResponse) => void;
  detalleDocumento: (row: PlanillaCxcResponse) => void;
  flujoCaja: (row: PlanillaCxcResponse) => void;
  adjuntos: (row: PlanillaCxcResponse) => void;
}

export function opcionesPlanillaCobranza(row: PlanillaCxcResponse, fns: PlanillaCobranzaFunciones): DropdownOption[] {
  return [
    {
      icon: 'editar',
      text: 'Descontabilizar',
      property: PERMISOS.descontabilizarCuentasCobrar,
      condition: row.situac == SITUACIONES_PLANILLA.CONTABILIZADA,
      action: () => fns.descontabilizar(row)
    },

    {
      icon: 'anular',
      text: 'Anular',
      condition: row.situac == SITUACIONES_PLANILLA.EMITIDA,
      action: () => fns.anular(row)
    },

    {
      icon: 'editar',
      text: 'Modificar',
      condition: row.situac == SITUACIONES_PLANILLA.EMITIDA,
      action: () => fns.modificar(row)
    },

    {
      icon: 'imprimir',
      text: 'Imprimir asiento contabilizado',
      condition: row.situac == SITUACIONES_PLANILLA.CONTABILIZADA,
      action: () => fns.imprimirContabilizado(row)
    },

    {
      icon: 'imprimir',
      text: 'Imprimir planilla',
      action: () => fns.imprimirPlanilla(row)
    },

    {
      icon: 'imprimir',
      text: 'Imprimir constancia',
      action: () => fns.imprimirConstancia(row)
    },

    {
      icon: 'correo',
      text: 'Enviar por correo',
      action: () => fns.enviarCorreo(row)
    },

    {
      icon: 'trazabilidad',
      text: 'Ver detalle de documento',
      action: () => fns.detalleDocumento(row)
    },

    {
      icon: 'trazabilidad',
      text: 'Flujo de caja',
      factor: FACTORES.tieneFlujoDeCaja,
      condition: row.situac == SITUACIONES_PLANILLA.CONTABILIZADA,
      action: () => fns.flujoCaja(row)
    },

    {
      icon: 'trazabilidad',
      text: 'Documentos adjuntos',
      action: () => fns.adjuntos(row)
    },
  ]
}
