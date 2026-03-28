import { tabsConsultaProveedor, tabsMantenimientoProveedor, tabsMantenimientoProveedorPush } from "@proveedor/utils/tabs";
import { filtrarTabsPorAcceso, MANTENIMIENTO } from "shared-tsi";

const mapTabProveedor = {
    [MANTENIMIENTO.REGISTRO]: tabsMantenimientoProveedor,
    [MANTENIMIENTO.UPDATE]: tabsMantenimientoProveedorPush,
    [MANTENIMIENTO.CONSULTA]: tabsConsultaProveedor
}

export function tabsValidos (accesos:any[], usecase: MANTENIMIENTO = MANTENIMIENTO.CONSULTA) {
  return filtrarTabsPorAcceso(mapTabProveedor[usecase],accesos)
}

