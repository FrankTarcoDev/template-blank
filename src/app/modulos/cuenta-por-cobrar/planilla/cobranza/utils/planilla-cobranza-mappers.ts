import { DecimalPipe } from "@angular/common";
import { DocPendienteCuentasCobrar, DocPendienteCuentasPagar } from "@cuentas-cobrar/planilla-shared/modals/features/md-buscar-cuentas-cobrar/models/doc-pendiente.model";
import { DetalleCuentaCobrar, DetalleCuentaPagar, DetalleDeposito } from "../models/planilla-cobranza.request";
import { formatFloat, formatNumber } from "shared-tsi";
import { CabeceraPlanilla } from "@cuentas-cobrar/planilla-shared/models/datasender";

export function procesarCxc(
  row: DocPendienteCuentasCobrar,
  contadorCobrar: number,
  decimalPipe: DecimalPipe,
  dataSender: () => CabeceraPlanilla
): DetalleCuentaCobrar {
  const isPen = row.tipmon == 'PEN';
  const amortiMN = isPen ? row.saldo * 1 : row.saldo * row.tipcam;
  const amortiME = isPen ? row.saldo / row.tipcam : row.saldo;
  const dhResult = (row.dh ?? '').toUpperCase() == 'D' ? 'H' : 'D';
  const item = contadorCobrar + 1;
  return {
    item,
    amorti: formatNumber(decimalPipe, row.saldo),
    doccan: row.refere01,
    codban: row.codban,
    cuenta: row.cuenta,
    dh: dhResult,
    docume: row.docume,
    impor01: formatNumber(decimalPipe, amortiMN),
    impor02: formatNumber(decimalPipe, amortiME),
    numbco: row.numbco,
    numint: row.numint,
    pagome: row.saldome,
    pagomn: row.saldomn,
    tcamb01: row.tipcam,
    tcamb02: row.tipcam,
    tipcam: row.tipcam,
    tipdoc: row.tipdoc,
    tipmon: row.tipmon,
    tipcan: row.mediopago || row.tipcan,
    doc_saldo: formatFloat(row.saldo, 2),
    doc_importe: formatFloat(row.importe, 2),
    doc_codcli: row.codcli,
    doc_razonc: row.razonc,
    doc_moneda: row.tipmon,
    doc_serie: row.serie,
    doc_numero: row.numero,
    doc_femisi: row.femisi,
    doc_fvenci: row.fvenci,
    doc_tipdoc: row.tipdoc,
    abrevi: row.abrevi,
    refere01: row.refere01,
    refere02: row.refere02,
    tope: row.tope,
    mediopago: row.mediopago,
    disabledimpor01: isPen && dataSender().moneda == 'PEN',
    disabledimpor02: !isPen,
  };
}

export function procesarCxp(
  row: DocPendienteCuentasPagar,
  contadorCobrar: number,
  decimalPipe: DecimalPipe,
  dataSender: () => CabeceraPlanilla
): DetalleCuentaPagar {
  const isPen = row.tipmon == 'PEN';
  const amortiMN = isPen ? row.saldo * 1 : row.saldo * row.tipcam;
  const amortiME = isPen ? row.saldo / row.tipcam : row.saldo;
  const dhResult = (row.dh ?? '').toUpperCase() == 'D' ? 'H' : 'D';
  const item = contadorCobrar + 1;
  return {
    item,
    amorti: formatNumber(decimalPipe, row.saldo),
    concep: row.concep,
    cuenta: row.cuenta,
    deposito: row.deposito,
    dh: dhResult,
    doccan: row.refere01,
    docume: row.docume,
    impor01: formatNumber(decimalPipe, amortiMN),
    impor02: formatNumber(decimalPipe, amortiME),
    numbco: row.numbco,
    numint: row.numint,
    pagome: row.saldome,
    pagomn: row.saldomn,
    tcamb01: row.tipcam,
    tcamb02: row.tipcam,
    tipcam: row.tipcam,
    tipdoc: row.tipdoc,
    tipmon: row.tipmon,
    codcli: row.codcli,
    razonc: row.razonc,
    saldo: row.saldo,
    tipcan: row.mediopago || row.tipcan,
    docu: row.docu,
    tipo: row.tipo,
    importe: row.importe,
    abrevi: row.abrevi,
    refere01: row.refere01,
    refere02: row.refere02,
    tope: row.tope,
    doc_fvenci: row.fvenci,
    doc_serie: row.serie,
    doc_numero: row.numero,
    doc_femisi: row.femisi,
    doc_saldo: formatFloat(row.saldo, 2),
    doc_importe: formatFloat(row.importe, 2),
    doc_codcli: row.codcli,
    doc_razonc: row.razonc,
    doc_moneda: row.tipmon,
    disabledimpor01: isPen && dataSender().moneda == 'PEN',
    disabledimpor02: !isPen,
  };
}

export function procesarOperacion(
  row: DetalleDeposito,
  contadorOperacion: number,
  dataSender: () => CabeceraPlanilla,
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
export function mapCabecera(c: CabeceraPlanilla) {
  return {
    concep: c.concep,
    dia: c.dia,
    femisi: c.femisi,
    libro: c.libro,
    mes: c.mes,
    tipcam: c.tipcam,
    moneda: c.tipmon,
    asiento: c.secuencia,
    periodo: c.periodo,
    situac: c.situac,
    coduni: c.coduni,
    desuni: c.desuni,
    codflu: c.codflu,
    desflu: c.desflu,
    disabledFlujo: !!c.codflu,
    disabledUnidad: !!c.coduni
  }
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