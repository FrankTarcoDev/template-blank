import { CabeceraPlanilla } from "@cuentas-cobrar/planilla-shared/models/datasender";

export class PlanillaDocVariosRequest{
    cabecera?:CabeceraPlanilla;
    documentos?:DetalleDocumento[];
    totales?:TotalesPlanilla;
}
export interface DetalleDocumento {
  item?: number
  id_cia?: number
  tipdoc?: number
  series?: string
  numdoc?: number
  libro?: string
  periodo?: number
  mes?: number
  secuencia?: number
  codcli?: string
  femisi?: string
  fvenci?: string
  refere?: string
  tipmon?: string
  tipcam?: number
  importe?: number
  importemn?: number
  importeme?: number
  tcamb01?: number
  tcamb02?: number
  impor01?: number
  impor02?: number
  codcob?: number
  comisi?: number
  codsuc?: number
  fcreac?: string
  factua?: string
  usuari?: string
  situac?: string
  cuenta?: string
  dh?: string
  codban?: string
  numint?: number
  codven?: number
  observ?: string
  tipcan?: number
  refere02?: string
  concep?: string
  codaval01?: string
  codaval02?: string
  codaval03?: string
  operac?: number
  codacep?: string

  codflu?: number
  coduni?: number
  desflu?: string
  desuni?: string

  doc_razonc?: string
  doc_razonc_acep?: string
  doc_razonc_aval01?: string
  doc_razonc_aval02?: string

  doc_codcli?: string
  desban?: string
  cuentacta?: string
  cuentacon?: string
  desoperac?: string
}

export class TotalesPlanilla {
  totdocumentos_mn?: number
  totdocumentos_me?: number
  totdebe01?: number
  totdebe02?: number
  tothaber01?: number
  tothaber02?: number
  totdiferencia01?: number
  totdiferencia02?: number
}