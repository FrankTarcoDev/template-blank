import { applyHandlers} from 'shared-tsi';
import { DecimalPipe } from '@angular/common';
import { WritableSignal } from '@angular/core';
import { DetalleCuentaCobrar } from '@cuentas-cobrar/planilla/cobranza/models/planilla-cobranza.request';
import { aplicarOperacion, calcularBlurAmorti, calcularBlurImportes, calcularChangeMoneda } from '@cuentas-cobrar/planilla/cobranza/utils/planilla-cobranza-config';

export function getColumnHandlers(
  monedaList: any,
  decimalPipe: DecimalPipe,
  dataSender: () => any,
  dataCobrar: WritableSignal<DetalleCuentaCobrar[]>
) {
  return {
    columnHandlers: {
      tipmon: {
        change: (row: DetalleCuentaCobrar) =>
          aplicarOperacion(dataCobrar, row, (r) =>
            calcularChangeMoneda(r, decimalPipe, dataSender().moneda)
          ),
        tipo: 'input-select',
        lista: monedaList,
        keyCodigo: 'codmon',
        keyDescri: 'desmon'
      },
      amorti: {
        blur: (row: DetalleCuentaCobrar) =>
          aplicarOperacion(dataCobrar, row, (r) =>
            calcularBlurAmorti(r, decimalPipe)
          )
      },
      impor01: {
        blur: (row: DetalleCuentaCobrar) =>
          aplicarOperacion(dataCobrar, row, (r) =>
            calcularBlurImportes(r, decimalPipe)
          )
      },
      impor02: {
        blur: (row: DetalleCuentaCobrar) =>
          aplicarOperacion(dataCobrar, row, (r) =>
            calcularBlurImportes(r, decimalPipe)
          )
      }
    }
  };
}

export function applyPlanillaCanjesConfig(
  tableHeaderCxc: any[],
  monedaList: any,
  decimalPipe: DecimalPipe,
  dataSender: () => any,
  dataCobrar: WritableSignal<DetalleCuentaCobrar[]>
) {
  const { columnHandlers } = getColumnHandlers(
    monedaList,
    decimalPipe,
    dataSender,
    dataCobrar
  );
  applyHandlers(tableHeaderCxc, columnHandlers);
}