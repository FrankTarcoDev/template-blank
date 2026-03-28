import { ToastService, validaPeriodo } from "ng-components-tsi";
import { validarVacioAndNull } from "shared-tsi";

export function validationsBuscarComisiones(toast: ToastService, sender: any, onlyPeriodo?: boolean): boolean {
    const { periodo, selectedRow } = sender

    if (!validaPeriodo(toast, periodo)) return false

    if (!onlyPeriodo) {
        if (!validarVacioAndNull(selectedRow)) {
            toast.warning('Advertencia', 'Debe seleccionar una comisión.')
            return false
        }
    }
    return true
}