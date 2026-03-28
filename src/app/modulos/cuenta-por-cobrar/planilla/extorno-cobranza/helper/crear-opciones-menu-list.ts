import { DropdownOption } from "ng-components-tsi";
import { FACTORES, PERMISOS } from "shared-tsi";
import { SITUACIONES_PLANILLA } from "../../../../../shared/utils/general/constantes-cxc";
import { PlanillaCxcResponse } from "../../../planilla-shared/models/planilla-cxc.response";

export interface PlanillaExtornoCobranzaFunciones {
  descontabilizar: (row: PlanillaCxcResponse) => void;
  anular: (row: PlanillaCxcResponse) => void;
  modificar: (row: PlanillaCxcResponse) => void;
  imprimirContabilizado: (row: PlanillaCxcResponse) => void;
  imprimirPlanilla: (row: PlanillaCxcResponse) => void;
  flujoCaja: (row: PlanillaCxcResponse) => void;
  adjuntos: (row: PlanillaCxcResponse) => void;
}

export function opcionesPlanillaExtornoCobranza(row: PlanillaCxcResponse, fns: PlanillaExtornoCobranzaFunciones): DropdownOption[] {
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
