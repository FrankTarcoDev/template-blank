import { CabeceraPlanilla } from "@cuentas-cobrar/planilla-shared/models/datasender";
import { DetalleLetra } from "@cuentas-cobrar/planilla/canjes-refinanciaciones/models/planilla-canjes.request";
import { DetalleCuentaCobrar, DetalleDeposito } from "@cuentas-cobrar/planilla/cobranza/models/planilla-cobranza.request";

export class PlanillaBancosRequest {
  cabecera?: CabeceraPlanilla;
  recepcion?: any
  doc_cliente ?: DetalleCuentaCobrar[]
  depositos ?: DetalleDeposito[]
  cargos ?: DetalleDeposito[]
  doc_letras ?: DetalleLetra[]
}