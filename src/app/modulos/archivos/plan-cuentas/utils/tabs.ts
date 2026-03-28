import { MANTENIMIENTO } from "shared-tsi";

export const tabsConsultaPlanCuentas = [
  { key: 'general', title: 'Datos generales', active: 1 },
  { key: 'clases', title: 'Clases', active: 2 },
  { key: 'creditos', title: 'Créditos', active: 3 }
]

export const tabsMantenimientoPlanCuentas = [
  { key: 'general', title: 'Datos generales', active: 1 }
]

export const tabsMantenimientoPlanCuentasPush = [
  { key: 'general', title: 'Datos generales', active: 1 },
  { key: 'clases', title: 'Clases', active: 2 },
  { key: 'alternativa', title: 'Cuenta alternativa', active: 3 }
]

export const mapTabPlanCuentas = {
  [MANTENIMIENTO.CONSULTA]: tabsConsultaPlanCuentas,
  [MANTENIMIENTO.REGISTRO]: tabsMantenimientoPlanCuentas,
  [MANTENIMIENTO.UPDATE]: tabsMantenimientoPlanCuentasPush
}