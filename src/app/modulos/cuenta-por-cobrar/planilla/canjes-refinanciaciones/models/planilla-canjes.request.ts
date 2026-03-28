import { CabeceraPlanilla } from '@cuentas-cobrar/planilla-shared/models/datasender';
import { DetalleCuentaCobrar } from '@cuentas-cobrar/planilla/cobranza/models/planilla-cobranza.request';

export class PlanillaCanjesRequest {
  cabecera?: CabeceraPlanilla;
  doc_cliente?: DetalleCuentaCobrar[];
  doc_letras?: DetalleLetra[];
  doc_cheques?: DetalleLetra[];
  totales?: TotalesPlanillaCanjes;
}
export interface DetalleLetra {
  item?: number;
  
  id_cia?: number;
  tipdoc?: number;
  series?: string;
  numdoc?: number;
  libro?: string;
  periodo?: number;
  mes?: number;
  secuencia?: number;
  codcli: string;
  femisi: string;
  fvenci: string;
  refere: string;
  tipmon: string;
  tipcam: number;
  importe: number;
  importemn: number;
  importeme: number;
  tcamb01: number;
  tcamb02: number;
  impor01: number;
  impor02: number;
  codcob?: number;
  comisi?: number;
  codsuc?: number;
  fcreac?: string;
  factua?: string;
  usuari?: string;
  situac?: string;
  cuenta: string;
  dh: string;
  codban?: string;
  numint?: number;
  codven?: number;
  observ?: string;
  tipcan?: number;
  refere02?: string;
  concep?: string;
  codaval01?: string;
  codaval02?: string;
  codaval03?: string;
  operac?: number;
  codacep: string;
  codflu?: number;
  coduni?: number;

  doc_codcli?: string;
  doc_razonc?: string;
  doc_razonc_acep?: string;
  doc_razonc_aval01?: string;
  doc_razonc_aval02?: string;
  desoperac?: string;
}
export interface TotalesPlanillaCanjes {
  totdoc_clie_mn?: number;
  totdoc_clie_me?: number;
  totdoc_letras_mn?: number;
  totdoc_letras_me?: number;
  totdoc_cheques_mn?: number;
  totdoc_cheques_me?: number;
  totdebe01?: number;
  totdebe02?: number;
  tothaber01?: number;
  tothaber02?: number;
  totdiferencia01?: number;
  totdiferencia02?: number;
}
