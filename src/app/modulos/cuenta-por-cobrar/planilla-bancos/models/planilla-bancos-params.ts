import { DetalleLetra } from "@cuentas-cobrar/planilla/canjes-refinanciaciones/models/planilla-canjes.request";
import { DetalleCuentaCobrar, DetalleDeposito } from "@cuentas-cobrar/planilla/cobranza/models/planilla-cobranza.request";

export interface PlanillaBancosParams {
  detalleCuentaCobrar?: DetalleCuentaCobrar[];
  detalleDeposito?: DetalleDeposito[];
  detalleLetra?: DetalleLetra[];
} 