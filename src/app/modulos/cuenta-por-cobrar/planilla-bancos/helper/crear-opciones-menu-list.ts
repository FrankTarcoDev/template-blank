import { DropdownOption } from "ng-components-tsi";
import { PERMISOS } from "shared-tsi";
import { PlanillaCxcResponse } from "../../planilla-shared/models/planilla-cxc.response";
import { SITUACIONES_PLANILLA } from "../../../../shared/utils/general/constantes-cxc";
import { PlanillaBancoTipo } from "../utils/constantes";

export interface PlanillaBancosFunciones {
  descontabilizar: (row: PlanillaCxcResponse) => void;
  anular: (row: PlanillaCxcResponse) => void;
  modificar: (row: PlanillaCxcResponse) => void;
  asignarFechaRecepcion: (row: PlanillaCxcResponse) => void;
  imprimirContabilizado: (row: PlanillaCxcResponse) => void;
  imprimirPlanilla: (row: PlanillaCxcResponse) => void;
  imprimirLetras: (row: PlanillaCxcResponse) => void;
  imprimirEndoso: (row: PlanillaCxcResponse) => void;
  exportarPlanillaBCp: (row: PlanillaCxcResponse) => void;
  adjuntos: (row: PlanillaCxcResponse) => void;
}

export function opcionesPlanillaBancos(row: PlanillaCxcResponse, fns: PlanillaBancosFunciones,tipoPlanilla:PlanillaBancoTipo): DropdownOption[] {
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
      icon: 'trazabilidad',
      text: 'Asignar fecha de recepción',
      condition: tipoPlanilla == PlanillaBancoTipo.ENVIO_DOCUMENTOS,
      action: () => fns.asignarFechaRecepcion(row)
    },

    {
      icon: 'imprimir',
      text: 'Imprimir planilla',
      action: () => fns.imprimirPlanilla(row)
    },
    {
      icon: 'imprimir',
      text: 'Imprimir',
      condition: tipoPlanilla == PlanillaBancoTipo.RENOVACION && row.situac == SITUACIONES_PLANILLA.CONTABILIZADA,
      action: () => null,
      submenu: [
        {
          icon: 'imprimir',
          text: 'Letras',
          action: () => fns.imprimirLetras(row)
        },

        {
          icon: 'imprimir',
          text: 'Endoso',
          action: () => fns.imprimirEndoso(row)
        },
      ]
    },
    {
      icon: 'excel',
      text: 'Exportar Planilla BCP',
      condition: tipoPlanilla == PlanillaBancoTipo.ENVIO_DOCUMENTOS && row.situac == SITUACIONES_PLANILLA.CONTABILIZADA,
      action: () => fns.exportarPlanillaBCp(row)
    },
    {
      icon: 'trazabilidad',
      text: 'Documentos adjuntos',
      action: () => fns.adjuntos(row)
    },
  ]
}
