import { filtrarTabsPorAcceso, MANTENIMIENTO } from "shared-tsi";
import { tabsConsultaClientes, tabsMantenimientoClientes, tabsMantenimientoClientesPush } from "./tabs";

const mapTabCliente = {
  [MANTENIMIENTO.REGISTRO]: tabsMantenimientoClientes,
  [MANTENIMIENTO.UPDATE]: tabsMantenimientoClientesPush,
  [MANTENIMIENTO.CONSULTA]: tabsConsultaClientes
}

export function tabsValidos(accesos: any[], usecase: MANTENIMIENTO = MANTENIMIENTO.CONSULTA) {
  return filtrarTabsPorAcceso(mapTabCliente[usecase], accesos)
}