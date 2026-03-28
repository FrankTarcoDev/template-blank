import { filtrarTabsPorAcceso, MANTENIMIENTO } from "shared-tsi";
import { tabsConsultaArticulos, tabsMantenimientoArticulos, tabsMantenimientoArticulosPush } from "./tabs";

const mapTabArticulo = {
  [MANTENIMIENTO.REGISTRO]: tabsMantenimientoArticulos,
  [MANTENIMIENTO.UPDATE]: tabsMantenimientoArticulosPush,
  [MANTENIMIENTO.CONSULTA]: tabsConsultaArticulos
}

export function tabsValidos(accesos: any[], usecase: MANTENIMIENTO) {
  return filtrarTabsPorAcceso(mapTabArticulo[usecase], accesos)
}