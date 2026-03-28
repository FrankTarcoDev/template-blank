import { CabeceraPlanilla } from '@cuentas-cobrar/planilla-shared/models/datasender';
import { DetalleDocumento } from '../models/planilla-doc-varios.request';
import { formatFloat } from 'shared-tsi';

export function procesarDocumento(
  row: DetalleDocumento,
  contadorDocumento: number,
  dataSender: () => CabeceraPlanilla,
): DetalleDocumento {
  const { moneda, tipcam } = dataSender();
  let importeMN = 1 * row.importe;
  let importeME = row.importe / formatFloat(tipcam, 3);
  if (moneda != 'PEN') {
    importeMN = row.importe * formatFloat(tipcam, 3);
    importeME = 1 * row.importe;
  }
  let tipcamMN = 1;
  let tipcamME = 1 / formatFloat(tipcam, 3);

  if (moneda != 'PEN') {
    tipcamMN = formatFloat(tipcam, 3);
    tipcamME = 1;
  }
  const item = contadorDocumento + 1;
  return {
    ...row,
    item,
    tipcam: formatFloat(tipcam, 3),
    impor01: importeMN,
    impor02: importeME,
    tipmon: moneda,
    tcamb01: tipcamMN,
    tcamb02: tipcamME,
  };
}

export function mapDocumentoForSave(
  documentos: DetalleDocumento[],
): DetalleDocumento[] {
  return documentos.map((item) => ({
    ...item,
    series: '999',
    codacep: item.codcli,
    importe: formatFloat(item.importe),
    importemn: item.impor01,
    importeme: item.impor02,
    doc_codcli: item.codcli,
    doc_moneda: item.tipmon,
    doc_importe: item.importe,
    doc_femisi: item.femisi,
    doc_fvenci: item.fvenci,
  }));
}
