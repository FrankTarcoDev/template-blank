import { DetalleMantenerAsiento } from "@contabilidad/mantener-asiento/models/mantener-asiento-request";
import { IReferenciaContable } from "@contabilidad/shared/models/referencia-contable.store.interface";
import { showError, ToastService } from "ng-components-tsi";

export function validaFormItemMantenerAsiento(sender: DetalleMantenerAsiento, enabledCcosto: boolean, enabledSubcco: boolean, enabledProyec: boolean, enabledValidacionRc:boolean, factorRc:boolean, rc:IReferenciaContable, toast: ToastService, omitir: boolean = false) {
    const { disabledCuenta, importe, impor01, impor02, dh, cuenta, topera, disabledCCosto, disabledSubcco, disabledProyec } = sender

    if (!omitir) {
        if (!disabledCuenta) return showError(toast, 'El campo "cuenta" es requerido.')
        if (!importe) return showError(toast, 'El campo "Importe" es requerido.')
        if (!impor01) return showError(toast, 'El campo "Imp MN" es requerido.')
        if (!impor02) return showError(toast, 'El campo "Imp ME" es requerido.')
        if (!dh) return showError(toast, 'El campo "D/H" es requerido.')
    }
    const requiredTOpera = cuenta?.startsWith('104')
    if (requiredTOpera && !topera) return showError(toast, 'El campo "Tipo Operación" es requerido para cuentas "104".')
    if (enabledCcosto && !disabledCCosto) return showError(toast, 'El campo "Centro costo" es requerido.')
    if (enabledSubcco && !disabledSubcco) return showError(toast, 'El campo "Subcentro costo" es requerido.')
    if (enabledProyec && !disabledProyec) return showError(toast, 'El campo "Proyecto" es requerido.')
    if (enabledValidacionRc && factorRc) {
        if (!rc.codclir) return showError(toast, 'El campo "Interlocutor" de la referencia contable es requerido.')
        if (!rc.codenv) return showError(toast, 'El campo "Sede" de la referencia contable es requerido.')    
    }   
    return true
}