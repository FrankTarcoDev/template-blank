import { DecimalPipe } from '@angular/common';
import { keyCxc } from '@cuentas-cobrar/planilla-shared/ui/utils/constantes';
import { keyCxp } from '@cuentas-pagar/planilla/planilla-shared/utils/constantes';
import { formatNumber, sumarValores } from 'shared-tsi';

export interface Cabecera {
  operacion: number;
  importe: string;
  moneda: string;
  importeMN: string;
  importeME: string;
}

export interface CabeceraContext {
  operacion: number;
  decimalPipe: DecimalPipe;

  depositos?: any[];
  detalle?: any[];
}

export type CabeceraBuilder = (ctx: CabeceraContext) => Cabecera;

export const cabeceraStrategies = new Map<string, CabeceraBuilder>([
  [
    keyCxc.COBRANZA,
    ({ operacion, depositos, decimalPipe }) => {
      const {
        deposito = 0,
        tipmon = '',
        impor01 = 0,
        impor02 = 0,
      } = depositos?.[0] ?? {};

      return {
        operacion,
        importe: formatNumber(decimalPipe, deposito),
        moneda: tipmon,
        importeMN: formatNumber(decimalPipe, impor01),
        importeME: formatNumber(decimalPipe, impor02),
      };
    },
  ],
  [
    keyCxp.PLANILLA_PAGO,
    ({ operacion, depositos, decimalPipe }) => {
      const {
        deposito = 0,
        tipmon = '',
        impor01 = 0,
        impor02 = 0,
      } = depositos?.[0] ?? {};

      return {
        operacion,
        importe: formatNumber(decimalPipe, deposito),
        moneda: tipmon,
        importeMN: formatNumber(decimalPipe, impor01),
        importeME: formatNumber(decimalPipe, impor02),
      };
    },
  ],
  [
    keyCxc.DOCUMENTOS_VARIOS,
    ({ operacion, detalle, decimalPipe }) => {
      const {
        tipmon = ''
      } = detalle?.[0] ?? {};

      return {
        operacion,
        importe: formatNumber(decimalPipe, sumarValores(detalle, 'importe', false)),
        moneda: tipmon,
        importeMN: formatNumber(decimalPipe, sumarValores(detalle, 'impor01', false)),
        importeME: formatNumber(decimalPipe, sumarValores(detalle, 'impor02', false)),
      };
    },
  ],
  [
    keyCxp.PLANILLA_DOC_VARIOS_CARGOS_ABONOS,
    ({ operacion, detalle, decimalPipe }) => {
      const {
        tipmon = ''
      } = detalle?.[0] ?? {};

      return {
        operacion,
        importe: formatNumber(decimalPipe, sumarValores(detalle, 'importe', false)),
        moneda: tipmon,
        importeMN: formatNumber(decimalPipe, sumarValores(detalle, 'impor01', false)),
        importeME: formatNumber(decimalPipe, sumarValores(detalle, 'impor02', false)),
      };
    },
  ],
]);