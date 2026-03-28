
import { ClienteResponse } from "@cliente/mantenimiento/models/cliente-response.model";
import { showError, ToastService, validarObligatorio } from "ng-components-tsi";

export function validateCliente(dataSender: ClienteResponse, inputs: any, toast: ToastService): boolean {
    const listConfiguracion = Object.values(inputs).filter((item: any) => item.required)
    if (!validarObligatorio(dataSender, listConfiguracion, toast)) return false
    const { dident, tident, codtpe, direc1 } = dataSender
    const obligaDident = ['01', '06']
    if (obligaDident.includes(tident) && !dident) return showError(toast, 'El campo Doc. de identidad es obligatorio.')
    if (codtpe == 2 && !direc1) return showError(toast, 'El campo Dirección 1 es obligatorio y mayor a 10 dígitos.')
    return true
}