
import { showError, ToastService, validarObligatorio } from "ng-components-tsi";
import { PlanCuentas } from "@plan-cuentas/models/plan-cuentas-model";
import { validarVacioAndNull } from "shared-tsi";

export function validarPlanCuentas(dataSender: PlanCuentas, inputs: any, toast: ToastService): boolean {
    const listConfiguracion = Object.values(inputs).filter((item: any) => item.required)
    if (!validarObligatorio(dataSender, listConfiguracion, toast)) return false
    const { destinoBool, balanceBool, balancecol, disabledDebe, disabledHaber } = dataSender

    if (destinoBool && !disabledDebe) return showError(toast, 'La cuenta configurada con Destino Automático, no tiene una cuenta Deber definida.')
    if (destinoBool && !disabledHaber) return showError(toast, 'La cuenta configurada con Destino Automático, no tiene una cuenta Haber definida.')
    if (balanceBool && !validarVacioAndNull(balancecol)) return showError(toast, 'Debe seleccionar una columna de balance.')
    return true
}
