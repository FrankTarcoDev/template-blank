import { ToastService, validaLista, validaPeriodo } from 'ng-components-tsi'

export function validationProcesos(
    toast: ToastService,
    periodo: number,
    tipinv: number,
    listas: {
        inventariosList: any[]
    },
    validateListas: boolean
): boolean {

    if (!validaPeriodo(toast, periodo)) return false
    if (validateListas) {
        if (!validaLista(toast, listas.inventariosList, tipinv, 'tipo de inventario', 'tipinv')) return false
    }

    return true
}