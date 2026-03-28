
import { Data } from "@angular/router";
import { addDays } from "@contabilidad/shared/utils/funciones";
import { calcularImportesYTipoCambio } from "@cuentas-cobrar/planilla-shared/utils/funciones";
import { DetalleLetra } from "@cuentas-cobrar/planilla/canjes-refinanciaciones/models/planilla-canjes.request";
import { DetalleCuentaCobrar } from "@cuentas-cobrar/planilla/cobranza/models/planilla-cobranza.request";

export function mapToLetra(data: DetalleCuentaCobrar, diasVencimiento: number) {
  return {
    item: data.item,
    codcli : data.doc_codcli,
    doc_razonc : data.doc_razonc,
    codacep : data.codacep,
    doc_razonc_acep : data.desacep,
    numdoc : +data.doc_numero,
    femisi: data.doc_fvenci,
    fvenci : addDays(data.doc_fvenci, diasVencimiento),
    operac : data.operac,
    desoperac : data.desoperac,
    importe : data.doc_importe,
    doc_saldo : data.doc_saldo,
    codaval01 : data.codaval01,
    doc_razonc_aval01 : data.desaval01,
    codaval02 : data.codaval02,
    doc_razonc_aval02 : data.desaval02,
    refere : data.docume,
    disabledCodaval01: !!data.codaval01,
    disabledCodaval02: !!data.codaval02,
    cuenta: data.cuenta,
    tipdoc: data.tipdoc,
    tipmon: data.doc_moneda,
    dh:'D',
    codban: data.codban,
    numbco: data.numbco
   }
}
export function mapToLetraFromDetalleLetra(data: any, tipcam: number) {
   const { importeMN, importeME, tipcamMN, tipcamME } =
      calcularImportesYTipoCambio(data.importe, data.doc_moneda,tipcam);
  return {
    ...data,
    tipcam: tipcam,
    tcamb01: tipcamMN,
    tcamb02: tipcamME,
    impor01 : importeMN,
    impor02 : importeME
  }
}
export function mapToDetalleDocumento(data: any, importe: number) {
   const { importeMN, importeME} =
      calcularImportesYTipoCambio(importe, data.doc_moneda,data.tipcam);
  return {
    ...data,
    amorti: importe,
    impor01 : importeMN,
    impor02 : importeME
  }
}

