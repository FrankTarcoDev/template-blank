import { DecimalPipe } from "@angular/common";
import { formatFloat, formatNumber } from "shared-tsi";
import { DocPendienteCxp } from "../models/documentos-pendientes";
import { HeaderDataSender } from "@cuentas-pagar/planilla/planilla-shared/models/data-sender";
import { DetalleDeposito } from "@cuentas-cobrar/planilla/cobranza/models/planilla-cobranza.request";
import { CabeceraPlanilla, DetalleCuentaCobrar, DetalleCuentaPagar } from "@cuentas-pagar/planilla/planilla-shared/models/cuenta-cobrar-pagar.request";

export function procesarDetalleCxp(
  row: DocPendienteCxp,
  index: number,
  contadorPagar: number,
  decimalPipe: DecimalPipe,
  dataSender: () => CabeceraPlanilla
): DetalleCuentaPagar {
  const isPen = row.tipmon == 'PEN';
  const amortiMN = isPen ? row.saldo * 1 : row.saldo * row.tipcam;
  const amortiME = isPen ? row.saldo / row.tipcam : row.saldo;
  const dhResult = (row.dh ?? '').toUpperCase() == 'D' ? 'H' : 'D';
  const item = contadorPagar + 1;

  const result = {
    abrevi: row.abrevi,
    amorti: formatNumber(decimalPipe, row.saldo),
    concep: row.concep,
    codcli: row.codcli,
    cuenta: row.cuenta,
    deposito: row.deposito,
    dh: dhResult,
    doc_codcli: row.codcli,
    doc_femisi: row.femisi,
    doc_fvenci: row.fvenci,
    doc_importe: formatFloat(row.importe, 2),
    doc_moneda: row.tipmon,
    doc_numero: row.numero,
    doc_razonc: row.razonc,
    doc_saldo: formatFloat(row.saldo, 2),
    doc_serie: row.serie,
    // doc_tipdoc: row.tipdoc,
    doccan: row.doccan,
    docu: row.docu,
    docume: row.docume,
    impor01: formatNumber(decimalPipe, amortiMN),
    impor02: formatNumber(decimalPipe, amortiME),
    importe: row.importe,
    item,
    // mediopago: row.mediopago,
    numbco: row.numbco,
    numint: row.numint,
    numintref: row.numintref,
    // pagome: row.saldome,
    // pagomn: row.saldomn,
    razonc: row.razonc,
    refere01: row.refere01,
    refere02: row.refere02,
    // saldo: row.saldo,
    swchkretiene: row.swchkretiene,
    swchksepaga: row.swchksepaga,
    tcamb01: row.tipcam,
    tcamb02: row.tipcam,
    tipcam: row.tipcam,
    tipcan: row.mediopago,
    // tipdoc: row.tipdoc,
    tipmon: row.tipmon,
    tope: row.tope,
    tipo: row.tipo,
    disabledimpor01: isPen && dataSender().tipmon == 'PEN',
    disabledimpor02: !isPen,
  };

  return Object.fromEntries(
    Object.entries(result).filter(([_, value]) => value !== undefined)
  );
}


export function procesarDetalleCxc(
  row: DocPendienteCxp,
  index: number,
  contadorCobrar: number,
  decimalPipe: DecimalPipe,
  dataSender: () => CabeceraPlanilla
): DetalleCuentaCobrar {
  const isPen = row.tipmon == 'PEN';
  const amortiMN = isPen ? row.saldo * 1 : row.saldo * row.tipcam;
  const amortiME = isPen ? row.saldo / row.tipcam : row.saldo;
  const dhResult = (row.dh ?? '').toUpperCase() == 'D' ? 'H' : 'D';
  const item = contadorCobrar + 1;

  const result = {
    abrevi: row.abrevi,
    amorti: formatNumber(decimalPipe, row.saldo),
    // concep: row.concepto,
    codban: row.codban,
    cuenta: row.cuenta,
    deposito: row.deposito,
    dh: dhResult,
    doc_codcli: row.codcli,
    doc_docume: row.docume,
    doc_femisi: row.femisi,
    doc_fvenci: row.fvenci,
    doc_importe: formatFloat(row.importe, 2),
    doc_moneda: row.tipmon,
    doc_numero: row.numero,
    doc_razonc: row.razonc,
    doc_saldo: formatFloat(row.saldo, 2),
    doc_serie: row.serie,
    doc_signo: null,
    doccan: row.doccan,
    docume: row.docume,
    impor01: formatNumber(decimalPipe, amortiMN),
    impor02: formatNumber(decimalPipe, amortiME),
    item,
    numbco: row.numbco,
    numint: row.numint,
    pagome: row.saldome,
    pagomn: row.saldomn,
    refdetalle: null,
    refere01: row.refere01,
    refere02: row.refere02,
    situac: null,
    swchksepaga: row.swchksepaga,
    swdep: null,
    tcamb01: row.tipcam,
    tcamb02: row.tipcam,
    tipcam: row.tipcam,
    tipcan: row.mediopago,
    tipdoc: row.tipdoc,
    tipmon: row.tipmon,
    disabledimpor01: isPen && dataSender().tipmon == 'PEN',
    disabledimpor02: !isPen,
  };

  return Object.fromEntries(
    Object.entries(result).filter(([_, value]) => value !== undefined)
  );
}

export function procesarOperacion(
  row: DetalleDeposito,
  contadorOperacion: number,
  dataSender: () => HeaderDataSender,
  index?: number
): DetalleDeposito {
  let tipcamMN = 1;
  let tipcamME = 1 / formatFloat(row.tipcam, 3);

  if (row.tipmon != 'PEN') {
    tipcamMN = formatFloat(row.tipcam, 3);
    tipcamME = 1;
  }
  const item = index ? contadorOperacion + index : contadorOperacion + 1;
  return {
    ...row,
    item,
    mes: dataSender().mes,
    tcamb01: tipcamMN,
    tcamb02: tipcamME,
  };
}

export function mapDisabledImportes(
  items: DetalleCuentaCobrar[] | DetalleCuentaPagar[],
  monedaPlanilla: string
) {

  const isPlanillaPen = monedaPlanilla == 'PEN'

  return items.map(item => ({
    ...item,
    disabledimpor01: item.tipmon == 'PEN' && isPlanillaPen,
    disabledimpor02: item.tipmon != 'PEN'
  }))
}