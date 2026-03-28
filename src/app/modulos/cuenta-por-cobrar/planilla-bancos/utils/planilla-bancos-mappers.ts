import { DecimalPipe } from "@angular/common";
import { DocPendienteCuentasCobrar } from "@cuentas-cobrar/planilla-shared/modals/features/md-buscar-cuentas-cobrar/models/doc-pendiente.model";
import { CabeceraPlanilla } from "@cuentas-cobrar/planilla-shared/models/datasender";
import { calcularImportesYTipoCambio } from "@cuentas-cobrar/planilla-shared/utils/funciones";
import { DetalleCuentaCobrar } from "@cuentas-cobrar/planilla/cobranza/models/planilla-cobranza.request";
import { formatFloat, formatNumber } from "shared-tsi";

export function procesarDocBanco(
  row: DocPendienteCuentasCobrar,
  contadorCobrar: number
): DetalleCuentaCobrar {
  const isPen = row.tipmon == 'PEN';
  const amortiMN = isPen ? row.saldo * 1 : row.saldo * row.tipcam;
  const amortiME = isPen ? row.saldo / row.tipcam : row.saldo;
  const dhResult = (row.dh ?? '').toUpperCase() == 'D' ? 'H' : 'D';
  const { tipcamMN, tipcamME } =
      calcularImportesYTipoCambio(row.saldo, row.tipmon, row.tipcam);
  const item = contadorCobrar + 1;
  return {
    item,
    amorti: row.saldo,
    doccan: row.refere01,
    codban: row.codban,
    cuenta: row.cuenta,
    dh: dhResult,
    docume: row.docume,
    impor01: amortiMN,
    impor02: amortiME,
    numbco: row.numbco,
    numint: row.numint,
    pagome: row.saldome,
    pagomn: row.saldomn,
    tcamb01: tipcamMN,
    tcamb02: tipcamME,
    tipcam: row.tipcam,
    tipdoc: row.tipdoc,
    tipmon: row.tipmon,
    tipcan: 1,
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

    operac: row.operac,
    desoperac: row.desoperac,
    codacep: row.codacep,
    desacep: row.desacep
  };
}
export function mapCabeceraBanco(c: CabeceraPlanilla) {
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
    codcob : c.codcob,
    conpag : c.conpag
  }
}