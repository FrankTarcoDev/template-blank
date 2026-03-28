import { CabeceraPlanilla } from "@cuentas-cobrar/planilla-shared/models/datasender";

export class PlanillaCobranzaRequest{
    cabecera?:CabeceraPlanilla;
    depositos?:DetalleDeposito[];
    doc_cliente?:DetalleCuentaCobrar[];
    doc_proveedor?:DetalleCuentaPagar[];
    totales?:TotalesPlanilla

}

export class DetalleCuentaCobrar {
  id_cia?: number
  libro?: string
  periodo?: string
  mes?: number
  secuencia?: number
  item?: number
  numint?: number
  tipcan?: number
  cuenta?: string
  dh?: string
  tipmon?: string
  doccan?: string
  docume?: string
  tipcam?: number | string
  amorti?: number | string
  tcamb01?: number
  tcamb02?: number
  impor01?: number | string
  impor02?: number | string
  pagomn?: number
  pagome?: number
  situac?: string
  numbco?: string
  deposito?: string
  swchksepaga?: string
  swdep?: string
  tipdoc?: number
  codban?: number | string
  refere01?: string
  refere02?: string
  abrevi?: string
  refdetalle?: string
  doc_codcli?: string
  doc_razonc?: string
  doc_moneda?: string
  doc_importe?: number
  doc_saldo?: number
  doc_femisi?: string
  doc_fvenci?: string
  doc_serie?: string
  doc_numero?: string
  doc_docume?: string
  doc_signo?: string
  doc_tipdoc?:number
  tope?:number;
  mediopago?:number;
  disabledimpor01?:boolean;
  disabledimpor02?:boolean;

  operac ?: number;
  desoperac ?: string;
  codacep ?: string;
  desacep ?: string;
  codaval01 ?: string;
  desaval01 ?: string;
  codaval02 ?: string
  desaval02 ?: string;
}


export class DetalleCuentaPagar {
  numintref?: number
  id_cia?: number
  libro?: string
  periodo?: string
  mes?: number
  secuencia?: number
  item?: number
  numint?: number
  tipo?: number
  docu?: number
  tipcan?: number
  cuenta?: string
  dh?: string
  tipmon?: string
  doccan?: string
  docume?: string
  tipcam?: number | string
  amorti?: number | string
  tcamb01?: number
  tcamb02?: number
  impor01?: number | string
  impor02?: number | string
  pagomn?: number
  pagome?: number
  situac?: string
  numbco?: string
  deposito?: string | number
  swchksepaga?: string
  swchkretiene?: string
  concep?: string
  retcodcli?: string
  retserie?: string
  retnumero?: string
  swchkajuscen?: string
  refere01?: string
  refere02?: string
  doc_codcli?: string
  doc_razonc?: string
  doc_moneda?: string
  doc_importe?: number
  doc_saldo?: number
  doc_femisi?: string
  doc_fvenci?: string
  doc_tipdoc_abrevi?: string
  doc_tipdoc?: string
  doc_serie?: string
  doc_numero?: string
  doc_docume?: string
  doc_signo?: string
  tipdoc?:number;
  codcli?:string;
  razonc?:string;
  saldo?:number;
  importe?:number;
  abrevi?:string;
  tope?:number;
  disabledimpor01?:boolean;
  disabledimpor02?:boolean;
}

export class DetalleDeposito {
  id_cia?: number
  libro?: string
  periodo?: string
  mes?: number
  secuencia?: number
  item?: number
  tipdep?: number
  doccan?: string
  cuenta?: string
  dh?: string
  tipmon?: string
  codban?: number
  op?: string
  agencia?: string
  tipcam?: number | string
  deposito?: number | string
  tcamb01?: number
  tcamb02?: number
  impor01?: number | string
  impor02?: number | string
  pagomn?: number
  pagome?: number
  situac?: string
  concep?: string
  codigo?: string
  razon?: string
  tdocum?: string
  serie?: string
  numero?: string
  proyec?: string
}


export class TotalesPlanilla {
  totdoc_clie_mn?: number
  totdoc_clie_me?: number
  totdoc_prov_mn?: number
  totdoc_prov_me?: number
  totdoc_apli_mn?: number
  totdoc_apli_me?: number
  totdeposito_mn?: number
  totdeposito_me?: number
  totdebe01?: number
  totdebe02?: number
  tothaber01?: number
  tothaber02?: number
  totdiferencia01?: number
  totdiferencia02?: number
}