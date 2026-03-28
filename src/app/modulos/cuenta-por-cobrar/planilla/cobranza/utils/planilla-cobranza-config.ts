import { applyHandlers, formatFloat, formatNumber } from 'shared-tsi';
import { DecimalPipe } from '@angular/common';
import { WritableSignal } from '@angular/core';
import { DetalleCuentaCobrar, DetalleCuentaPagar } from '../models/planilla-cobranza.request';

export function calcularChangeMoneda(row: DetalleCuentaCobrar | DetalleCuentaPagar, decimalPipe: DecimalPipe, monedaSender: string) {
  const amorti = formatFloat(row.amorti);
  const tipcam = formatFloat(row.tipcam, 3);
  const isMN = row.tipmon === 'PEN';

  let impor01 = amorti;
  let impor02 = amorti / tipcam;

  if (!isMN) {
    impor01 = amorti * tipcam;
    impor02 = amorti;
  }

  return {
    impor01: formatNumber(decimalPipe, impor01),
    impor02: formatNumber(decimalPipe, impor02),
    disabledimpor01: isMN && monedaSender === 'PEN',
    disabledimpor02: !isMN,
  };
}

export function calcularBlurAmorti(row: DetalleCuentaCobrar | DetalleCuentaPagar, decimalPipe: DecimalPipe) {
  const amorti = formatFloat(row.amorti);
  const tipcam = formatFloat(row.tipcam, 3);
  const isMN = row.tipmon === 'PEN';

  if (isMN) {
    return {
      impor01: formatNumber(decimalPipe, amorti),
      impor02: formatNumber(decimalPipe, amorti / tipcam),
    };
  } else {
    return {
      impor01: formatNumber(decimalPipe, amorti * tipcam),
      impor02: formatNumber(decimalPipe, amorti),
    };
  }
}

export function calcularBlurImportes(row: DetalleCuentaCobrar | DetalleCuentaPagar, decimalPipe: DecimalPipe) {
  const impor01 = formatFloat(row.impor01);
  const impor02 = formatFloat(row.impor02);
  const operacion = impor01 / impor02;
  return {
    tipcam: formatNumber(decimalPipe, operacion, '1.3-3'),
  };
}

export function aplicarOperacion<T extends { item?: unknown }>(
  lista: WritableSignal<T[]>,
  row: T,
  updater: (row: T) => Partial<T>
) {
  lista.update(data =>
    data.map(col =>
      col.item === row.item
        ? { ...col, ...updater(row) }
        : col
    )
  );
}

export function getColumnHandlers(
  monedaList: any,
  decimalPipe: DecimalPipe,
  dataSender: () => any,
  dataCobrar: WritableSignal<DetalleCuentaCobrar[]>,
  dataPagar: WritableSignal<DetalleCuentaPagar[]>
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
    },
    columnHandlersCxp: {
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
      }
    }
  };
}

export function applyPlanillaCobranzaConfig(
  tableHeaderCxc: any[],
  tableHeaderCxp: any[],
  monedaList: any,
  decimalPipe: DecimalPipe,
  dataSender: () => any,
  dataCobrar: WritableSignal<DetalleCuentaCobrar[]>,
  dataPagar: WritableSignal<DetalleCuentaPagar[]>
) {
  const { columnHandlers, columnHandlersCxp } = getColumnHandlers(
    monedaList,
    decimalPipe,
    dataSender,
    dataCobrar,
    dataPagar
  );
  applyHandlers(tableHeaderCxc, columnHandlers);
  applyHandlers(tableHeaderCxp, columnHandlersCxp);
}
export function getColumnHandlersDetalle(
  monedaList: any,
  decimalPipe: DecimalPipe,
  dataSender: () => any,
  dataCobrar: WritableSignal<DetalleCuentaCobrar[] | DetalleCuentaPagar[]>
) {
  return {
    columnHandlers: {
      tipmon: {
        change: (row: DetalleCuentaCobrar | DetalleCuentaPagar) =>
          aplicarOperacion(dataCobrar, row, (r) =>
            calcularChangeMoneda(r, decimalPipe, dataSender().moneda)
          ),
        tipo: 'input-select',
        lista: monedaList,
        keyCodigo: 'codmon',
        keyDescri: 'desmon'
      },
      amorti: {
        blur: (row: DetalleCuentaCobrar | DetalleCuentaPagar) =>
          aplicarOperacion(dataCobrar, row, (r) =>
            calcularBlurAmorti(r, decimalPipe)
          )
      },
      impor01: {
        blur: (row: DetalleCuentaCobrar | DetalleCuentaPagar) =>
          aplicarOperacion(dataCobrar, row, (r) =>
            calcularBlurImportes(r, decimalPipe)
          )
      },
      impor02: {
        blur: (row: DetalleCuentaCobrar | DetalleCuentaPagar) =>
          aplicarOperacion(dataCobrar, row, (r) =>
            calcularBlurImportes(r, decimalPipe)
          )
      }
    }
  };
}
export function applyDetalleConfig(
  tableHeader: any[],
  monedaList: any,
  decimalPipe: DecimalPipe,
  dataSender: () => any,
  data: WritableSignal<DetalleCuentaCobrar[] | DetalleCuentaPagar[]>
) {
  const { columnHandlers } = getColumnHandlersDetalle(
    monedaList,
    decimalPipe,
    dataSender,
    data
  );
  applyHandlers(tableHeader, columnHandlers);
}