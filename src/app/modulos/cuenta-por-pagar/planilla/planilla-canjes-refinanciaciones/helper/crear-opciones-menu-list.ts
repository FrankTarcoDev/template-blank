import { DropdownOption } from "ng-components-tsi";
import { PERMISOS } from "shared-tsi";
import { CuentaPagarResponse } from "../../planilla-shared/models/cuenta-pagar-response.model";
import { SITUACIONES_PLANILLA } from "../../../../../shared/utils/general/constantes-cxc";

export interface PlanillaCanjesFuncionesCxp {

  anular: (row: CuentaPagarResponse) => void;
  modificar: (row: CuentaPagarResponse) => void;
  detalleDocumento: (row: CuentaPagarResponse) => void;
  descontabilizar: (row: CuentaPagarResponse) => void;
  aprobar: (row: CuentaPagarResponse) => void;
  imprimirContabilizado: (row: CuentaPagarResponse) => void;
  imprimirPlanilla: (row: CuentaPagarResponse) => void;
  adjuntos: (row: CuentaPagarResponse) => void;
}

export function opcionesPlanillaCanjesCxp(row: CuentaPagarResponse, fns: PlanillaCanjesFuncionesCxp): DropdownOption[] {
  return [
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
      icon: 'trazabilidad',
      text: 'Ver detalle documento',
      action: () => fns.detalleDocumento(row)
    },
    {
      icon: 'editar',
      text: 'Descontabilizar',
      property: PERMISOS.descontabilizarCuentasPagar,
      condition: row.situac == SITUACIONES_PLANILLA.CONTABILIZADA,
      action: () => fns.descontabilizar(row)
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
      text: 'Documentos adjuntos',
      action: () => fns.adjuntos(row)
    }
  ]
}