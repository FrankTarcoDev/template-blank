import { formatFloat } from "shared-tsi";
import { DetalleCuentaCobrar, DetalleCuentaPagar, DetalleDeposito } from "../models/planilla-cobranza.request";
import { keyCxc } from "@cuentas-cobrar/planilla-shared/ui/utils/constantes";

export function cleanCobrar(data: DetalleCuentaCobrar[], concep: string, keyDocumento?:keyCxc): DetalleCuentaCobrar[] {
  return data.map(item => ({
    ...item,
    amorti: formatFloat(item.amorti),
    impor01: formatFloat(item.impor01),
    impor02: formatFloat(item.impor02),
    tcamb01: formatFloat(item.tipcam, 3),
    tcamb02: formatFloat(item.tipcam, 3),
    concep,
    ...(keyDocumento == keyCxc.EXTORNO_COBRANZA && { tipcan: 1})
  }));
}

export function cleanPagar(data: DetalleCuentaPagar[], concep: string, keyDocumento?:keyCxc): DetalleCuentaPagar[] {
  return data.map(item => ({
    ...item,
    amorti: formatFloat(item.amorti),
    impor01: formatFloat(item.impor01),
    impor02: formatFloat(item.impor02),
    tcamb01: formatFloat(item.tipcam, 3),
    tcamb02: formatFloat(item.tipcam, 3),
    concep,
    ...(keyDocumento == keyCxc.EXTORNO_COBRANZA && { tipcan: 1})
  }));
}

export function cleanOperacion(data: DetalleDeposito[], concep: string): DetalleDeposito[] {
  return data.map(item => {
    const tcamb01 = item.tipmon == 'PEN' ? 1 : item.tipcam;
    const tcamb02 = item.tipmon == 'PEN' ? (1 / formatFloat(item.tipcam, 3)) : 1;
    return {
      ...item,
      impor01: formatFloat(item.impor01),
      impor02: formatFloat(item.impor02),
      deposito: formatFloat(item.deposito),
      tcamb01: formatFloat(tcamb01, 3),
      tcamb02: formatFloat(tcamb02, 3),
      concep
    };
  });
}