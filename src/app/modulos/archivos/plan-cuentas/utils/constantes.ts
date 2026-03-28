import { datatablePlanCuentasAlternativa, datatablePlanCuentasClases } from "./datatable";

export enum DETALLE_PLAN_CUENTAS {
  CLASES = 'Clase',
  CUENTA_ALTERNATIVA = 'Cuenta alternativa'
}

export const campos_check_plan_cuentas = ['destino', 'ccosto', 'imputa', 'proyec', 'refere', 'balance', 'concilia'] as const

export const NIVELES_PLAN_CUENTAS = [
  { codigo: 0, descri: 'Sin Nivel' },
  { codigo: 1, descri: 'Nivel 1' },
  { codigo: 2, descri: 'Nivel 2' },
  { codigo: 3, descri: 'Nivel 3' },
  { codigo: 4, descri: 'Nivel 4' },
  { codigo: 5, descri: 'Nivel 5' }
]

export const DOCUMENTOS_ORIGEN_PLAN_CUENTAS = [
  { codigo: 0, descri: 'Ninguno' },
  { codigo: 1, descri: 'Clientes' },
  { codigo: 2, descri: 'Proveedor' },
  { codigo: 3, descri: 'Empleado' },
  { codigo: 4, descri: 'Obrero' },
  { codigo: 5, descri: 'Otros' },
  { codigo: 6, descri: 'Cta. Bancos' }
]

export const BALANCE_PLAN_CUENTAS = [
  { codigo: '', descri: 'No definido' },
  { codigo: 'I', descri: 'Inventario' },
  { codigo: 'N', descri: 'Naturaleza' },
  { codigo: 'F', descri: 'Función' },
  { codigo: 'R', descri: 'Naturaleza y función' },
  { codigo: 'S', descri: 'Saldos' }
]

export const mapTableHeaderPlancuentas = {
  [DETALLE_PLAN_CUENTAS.CLASES]: datatablePlanCuentasClases,
  [DETALLE_PLAN_CUENTAS.CUENTA_ALTERNATIVA]: datatablePlanCuentasAlternativa
}

export const mapKeyTablePlanCuentas = {
  [DETALLE_PLAN_CUENTAS.CLASES]: 'clase',
  [DETALLE_PLAN_CUENTAS.CUENTA_ALTERNATIVA]: 'codigo'
}