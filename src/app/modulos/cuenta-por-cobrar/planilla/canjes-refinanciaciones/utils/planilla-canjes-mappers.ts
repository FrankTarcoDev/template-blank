import { CabeceraPlanilla } from '@cuentas-cobrar/planilla-shared/models/datasender';
import { calcularImportesYTipoCambio } from '@cuentas-cobrar/planilla-shared/utils/funciones';
import { DetalleCuentaCobrar } from '@cuentas-cobrar/planilla/cobranza/models/planilla-cobranza.request';
import { cleanNumber, formatFloat } from 'shared-tsi';
import { DetalleLetra } from '../models/planilla-canjes.request';

export function procesarLetra(
  row: any,
  contadorLetra: number,
  dataSender: () => CabeceraPlanilla,
): any {
  const { moneda, tipcam } = dataSender();
  const { importeMN, importeME, tipcamMN, tipcamME } =
    calcularImportesYTipoCambio(row.importe, moneda, tipcam);
  const item = contadorLetra + 1;
  return {
    ...row,
    item,
    tipcam: formatFloat(tipcam, 3),
    impor01: importeMN,
    impor02: importeME,
    tipmon: moneda,
    tcamb01: tipcamMN,
    tcamb02: tipcamME,
    doc_moneda: moneda,
    dh: 'D',
  };
}
export function procesarLetraDinamica(
  row: any,
  contadorLetra: number,
  dataSender: () => CabeceraPlanilla,
  doc_cliente: DetalleCuentaCobrar,
): any {
  const { moneda, tipcam } = dataSender();
  const { tipcamMN, tipcamME } = calcularImportesYTipoCambio(
    row.importe,
    moneda,
    tipcam,
  );
  const { doc_codcli, doc_razonc, doc_serie, doc_numero } = doc_cliente;
  const item = contadorLetra + 1;
  return {
    ...row,
    item,
    tipcam: formatFloat(tipcam, 3),
    importemn: row.impor01,
    importeme: row.impor02,
    tipmon: moneda,
    tcamb01: tipcamMN,
    tcamb02: tipcamME,
    doc_moneda: moneda,
    dh: 'D',
    refere: row.referencia || `${doc_serie}-${doc_numero}`,
    codcli: doc_codcli,
    doc_razonc,
    codacep: doc_codcli,
    fvenci: row.fecha,
    doc_razonc_acep: doc_razonc
  };
}
export function procesarChequeCobranza(
  row: any,
  contadorCheque: number,
  dataSender: () => CabeceraPlanilla,
) {
  const { moneda, tipcam } = dataSender();
  const importe = cleanNumber(row.importe) || 0;
  const { importeMN, importeME, tipcamMN, tipcamME } =
    calcularImportesYTipoCambio(importe, moneda, tipcam);
  const item = contadorCheque + 1;
  return {
    ...row,
    item,
    importe,
    tipcam: formatFloat(tipcam, 3),
    impor01: importeMN,
    impor02: importeME,
    tipmon: moneda,
    tcamb01: tipcamMN,
    tcamb02: tipcamME,
    doc_moneda: moneda,
    dh: 'D',
  };
}
export function mapLetrasForSave(
  letras: DetalleLetra[]
): DetalleLetra[] {
  return letras.map(letra=>({
    ...letra,
    codcli: letra.codcli,
    femisi: letra.femisi,
    fvenci: letra.fvenci,
    refere: letra.refere,
    tipmon: letra.tipmon,
    tipcam: letra.tipcam,
    importe: letra.importe,
    importemn: letra.importemn,
    importeme: letra.importeme,
    tcamb01: letra.tcamb01,
    tcamb02: letra.tcamb02,
    impor01: letra.impor01,
    impor02: letra.impor02,
    cuenta: letra.cuenta,
    dh: letra.dh,
    codacep: letra.codacep,
    numdoc: letra.numdoc,
    series: letra.series
  }))
}