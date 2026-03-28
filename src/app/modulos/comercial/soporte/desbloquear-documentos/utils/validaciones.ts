import { ToastService, validaLista } from 'ng-components-tsi'
import { validarVacioAndNull } from 'shared-tsi'

export function validacionesActivarDocumentosAnulados(
    toast: ToastService,
    sender: any,
    listas: {
        tipoDocumentosList: any[]
    }
): boolean {
    const { tipdoc, numint } = sender

    if (!validaLista(toast, listas.tipoDocumentosList, tipdoc, 'tipo de documento', 'tipdoc')) return false
    if (!validarVacioAndNull(numint)) {
        toast.warning('Advertencia', 'Debe ingresar un número interno.')
        return false
    }
    return true
}
