import { ToastService, validaLista } from "ng-components-tsi"
import { validarVacioAndNull } from "shared-tsi"

export function validationConsultArticulosIsc(
    toast: ToastService,
    sender: any,
    listas: {
        inventariosList: any[]
    }
): boolean {
    if (!validarVacioAndNull(sender.desart)) { toast.warning('Advertencia', 'Debe ingresar una descripción de artículo.'); return false }
    if (!validaLista(toast, listas.inventariosList, sender.tipinv, 'inventario', 'tipinv')) return false
    return true
}

export function validationConsultArticulosExonerados(
    toast: ToastService,
    sender: any,
    listas: {
        inventariosList: any[]
        sucursalList: any[]
    }
): boolean {
    if (!validaLista(toast, listas.inventariosList, sender.tipinv, 'inventario', 'tipinv')) return false
    if (!validaLista(toast, listas.sucursalList, sender.codsuc, 'sucursal', 'codsuc')) return false
    return true
}