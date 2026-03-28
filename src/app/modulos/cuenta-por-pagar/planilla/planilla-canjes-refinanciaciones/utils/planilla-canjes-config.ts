import { applyHandlers} from 'shared-tsi';
import { DecimalPipe } from '@angular/common';
import { WritableSignal } from '@angular/core';
import { CabeceraPlanilla, DetalleCuentaPagar } from '@cuentas-pagar/planilla/planilla-shared/models/cuenta-cobrar-pagar.request';
import { aplicarOperacion, calcularBlurAmorti, calcularBlurImportes, calcularChangeMoneda } from '@cuentas-pagar/planilla/planilla-pago/utils/planilla-pagos-config';

export function getColumnHandlers(
  monedaList: any,
  decimalPipe: DecimalPipe,
  dataSender: () => any,
  dataPagar: WritableSignal<DetalleCuentaPagar[]>
) {
  return {
    columnHandlers: {
      tipmon: {
        change: (row: DetalleCuentaPagar) =>
          aplicarOperacion(dataPagar, row, (r) =>
            calcularChangeMoneda(r, decimalPipe, dataSender().moneda)
          ),
        tipo: 'input-select',
        lista: monedaList,
        keyCodigo: 'codmon',
        keyDescri: 'desmon'
      },
      amorti: {
        blur: (row: DetalleCuentaPagar) =>
          aplicarOperacion(dataPagar, row, (r) =>
            calcularBlurAmorti(r, decimalPipe)
          )
      },
      impor01: {
        blur: (row: DetalleCuentaPagar) =>
          aplicarOperacion(dataPagar, row, (r) =>
            calcularBlurImportes(r, decimalPipe)
          )
      },
      impor02: {
        blur: (row: DetalleCuentaPagar) =>
          aplicarOperacion(dataPagar, row, (r) =>
            calcularBlurImportes(r, decimalPipe)
          )
      },
      refere:{
        blur: (row: DetalleCuentaPagar) => null
      }
    }
  };
}

export function applyPlanillaCanjesConfig(
  tableHeaderCxp: any[],
  monedaList: any,
  decimalPipe: DecimalPipe,
  dataSender: () => CabeceraPlanilla,
  dataPagar: WritableSignal<DetalleCuentaPagar[]>
) {
  const { columnHandlers } = getColumnHandlers(
    monedaList,
    decimalPipe,
    dataSender,
    dataPagar
  );
  applyHandlers(tableHeaderCxp, columnHandlers);
}