import { DropdownOption } from "ng-components-tsi";
import { FACTORES, PERMISOS } from "shared-tsi";
import { CuentaPagarResponse } from "../../planilla-shared/models/cuenta-pagar-response.model";
import { SITUACIONES_PLANILLA, ESTADOS_PLANILLA } from "../../../../../shared/utils/general/constantes-cxc";

export interface PlanillaPagoFuncionesCxp {

  anular: (row: CuentaPagarResponse) => void;
  modificar: (row: CuentaPagarResponse) => void;
  detalleDocumento: (row: CuentaPagarResponse) => void;
  descontabilizar: (row: CuentaPagarResponse) => void;
  aprobar: (row: CuentaPagarResponse) => void;
  imprimirContabilizado: (row: CuentaPagarResponse) => void;
  imprimirPlanilla: (row: CuentaPagarResponse) => void;
  imprimirCheque: (row: CuentaPagarResponse) => void;
  enviarCorreo: (row: CuentaPagarResponse) => void;
  flujoDeCaja: (row: CuentaPagarResponse) => void;
  pagoBCP: (row: CuentaPagarResponse) => void;
  pagoBBVA: (row: CuentaPagarResponse) => void;
  pagoINTERBANK: (row: CuentaPagarResponse) => void;
  retencion: (row: CuentaPagarResponse) => void;
  adjuntos: (row: CuentaPagarResponse) => void;
}

export function opcionesPlanillaPagoCxp(row: CuentaPagarResponse, fns: PlanillaPagoFuncionesCxp, configuraciones): DropdownOption[] {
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
      icon: 'check',
      text: 'Aprobar / Desaprobar',
      condition:
          row.situac == SITUACIONES_PLANILLA.EMITIDA &&
          row.situacda == ESTADOS_PLANILLA.EN_ESPERA &&
          configuraciones?.aprobacionCxp &&
          configuraciones?.aprobacionPagos,
      action: () => fns.aprobar(row)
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
      icon: 'imprimir',
      text: 'Imprimir cheque voucher',
      action: () => fns.imprimirCheque(row)
    },
    {
      icon: 'correo',
      text: 'Enviar por correo',
      condition: row.situac == SITUACIONES_PLANILLA.CONTABILIZADA,
      action: () => fns.enviarCorreo(row)
    },
    {
      icon: 'trazabilidad',
      text: 'Flujo de caja',
      factor: FACTORES.tieneFlujoDeCaja,
      condition: row.situac == SITUACIONES_PLANILLA.CONTABILIZADA,
      action: () => fns.flujoDeCaja(row)
    },
    {
      icon: 'imprimir',
      text: 'Archivo de pago masivo',
      condition: row.situac != SITUACIONES_PLANILLA.ANULADA,
      submenu: [
        { icon: 'check', text: 'BCP', action: () => fns.pagoBCP(row) },
          { icon: 'check', text: 'BBVA', action: () => fns.pagoBBVA(row) },
          { icon: 'check', text: 'INTERBANK', action: () => fns.pagoINTERBANK(row) }
      ]
    },
    {
      icon: 'imprimir',
      text: 'Genera retención',
      condition: row.situac != SITUACIONES_PLANILLA.ANULADA && row.swretencion != 'S',
      action: () => fns.retencion(row)
    },
    {
      icon: 'trazabilidad',
      text: 'Documentos adjuntos',
      action: () => fns.adjuntos(row)
    }
  ]
}