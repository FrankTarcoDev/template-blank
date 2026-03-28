import { showError, ToastService, validarObligatorio } from "ng-components-tsi";
import { Articulo, ClasesAlternativos } from "../models/articulo.model";

export function validateArticulo(sender: Articulo, inputs: any, toast: ToastService): boolean {
    const listConfiguracion = Object.values(inputs).filter((item: any) => item.required)
    if (!validarObligatorio(sender, listConfiguracion, toast)) return false
    return true
}

export function validateClasesAlternativas(sender: ClasesAlternativos, inputs: any, toast: ToastService): boolean {
    const listConfiguracion = Object.values(inputs).filter((item: any) => item.required)
    if (!validarObligatorio(sender, listConfiguracion, toast)) return false
    const { vreal, clase } = sender
    if ([1, 2].includes(clase) && !vreal) return showError(toast, 'El campo Decimal es obligatorio.')
    return true
}