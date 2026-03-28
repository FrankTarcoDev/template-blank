
import { showError, ToastService, validarObligatorio } from "ng-components-tsi";
import { CabeceraMantenerAsiento } from "../models/mantener-asiento-request";
import { FORM_CABECERA_ASIENTO } from "../utils/form-configuration";
import { validarVacioAndNull } from "shared-tsi";

export function validateAsiento(dataSender: CabeceraMantenerAsiento, toast: ToastService, validaBanco:boolean, validaReferencia:boolean): boolean {
    const {codban, referencia} = dataSender
    const inputs = FORM_CABECERA_ASIENTO
    const listConfiguracion = Object.values(inputs).filter((item: any) => item.required)
    if (!validarObligatorio(dataSender, listConfiguracion, toast)) return false
    if( validaBanco && !validarVacioAndNull(codban)) return showError(toast, 'El campo Banco es obligatorio')
    if( validaReferencia && !referencia) return showError(toast, 'El campo Operación es obligatorio')
    return true
}