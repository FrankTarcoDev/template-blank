import { ToastService, validaLista } from "ng-components-tsi"
import { validarVacioAndNull } from "shared-tsi";

export function validationListaPrecios(
    toast: ToastService,
    sender: any,
    listas: {
        inventariosList: any[]
        titulosList: any[]
    },
    isPrecioClientes: boolean,
    validate: boolean = false
): boolean {
    const { tipinv, codtit, codprov, desprov } = sender
    if (validate && !isPrecioClientes) {
        if (!validarVacioAndNull(codprov)) {
            toast.warning('Advertencia', 'Debe ingresar un código de proveedor.')
            return false
        }
        if (!validarVacioAndNull(desprov)) {
            toast.warning('Advertencia', 'Debe ingresar una descripción de proveedor.')
            return false
        }
    }
    if (!validaLista(toast, listas.inventariosList, tipinv, 'inventario', 'tipinv')) return false
    if (!validaLista(toast, listas.titulosList, codtit, 'título de lista', 'codtit')) return false
    return true
}