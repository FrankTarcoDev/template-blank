import { MANTENIMIENTO } from "shared-tsi";

export const tabsMantenimientoSubcentroCostos = [
  { key: 'general', title: 'Datos generales', active: 1 }
]

export const tabsMantenimientoSubcentroCostosPush = [
  { key: 'general', title: 'Datos generales', active: 1 },
  { key: 'clases', title: 'Clases', active: 2 }
]

export const mapTabSubCentroCosto = {
  [MANTENIMIENTO.REGISTRO]: tabsMantenimientoSubcentroCostos,
  [MANTENIMIENTO.UPDATE]: tabsMantenimientoSubcentroCostosPush
}