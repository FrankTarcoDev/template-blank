
import { ToastService, validarObligatorio } from "ng-components-tsi";
import { SubcentroCosto } from "../models/subcentro-costo.model";

export function validateSubcentroCosto(sender: SubcentroCosto, inputs: any, toast: ToastService): boolean {
    const listConfiguracion = Object.values(inputs).filter((item: any) => item.required)
    if (!validarObligatorio(sender, listConfiguracion, toast)) return false
    return true
}