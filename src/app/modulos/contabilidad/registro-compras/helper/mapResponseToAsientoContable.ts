import { RegistroComprasRequest } from "../models/registro-compras-request";

export function mapAsientoResponse(res: RegistroComprasRequest) {
  const asiento = res?.asiento ?? {};
  const cabecera = asiento?.cabecera ?? {};
  const detalle = Array.isArray(asiento?.detalle) ? asiento.detalle : [];

  return {
    ...res,
    asiento: {
      ...asiento,
      cabecera: {
        ...cabecera,
        femisi: cabecera?.fecha ?? null,
        tipcam:
          cabecera?.tcamb01 && cabecera?.tcamb02
            ? cabecera.tcamb01 / cabecera.tcamb02
            : null
      },
      detalle: detalle.map(det => ({
        ...det,
        tcambio:
          det?.tcambio01 && det?.tcambio02
            ? det.tcambio01 / det.tcambio02
            : null,
        disabledCuenta: !!det?.cuenta,
        disabledCCosto: !!det?.ccosto,
        disabledProyec: !!det?.proyec,
        disabledSubcco: !!det?.subcco,
        allDisabledCliente: true,
        disabledFecha: true,
        disabledNumero: true,
        disabledSerie: true,
        disabledTdocum: true
      }))
    }
  };
}