import { PlanCuentas } from "@plan-cuentas/models/plan-cuentas-model";
import { fechaActual } from "shared-tsi";

export function assignDefectPlanCuenta(sender: PlanCuentas, coduser:string) {
    sender.dh = 'D'
    sender.nivel = 0
    sender.codtana = 0
    sender.docori = 0
    sender.moneda01 = 'PEN'
    sender.moneda02 = 'PEN'
    sender.balancecol = ''
    sender.fhabdes = fechaActual
    sender.fhabhas = fechaActual
    sender.destinoBool = false
    sender.usuari = coduser
}