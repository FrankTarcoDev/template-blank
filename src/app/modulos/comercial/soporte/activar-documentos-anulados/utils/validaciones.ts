import { ToastService, validaLista } from 'ng-components-tsi'
import { validarVacioAndNull } from 'shared-tsi'

export function validationConsultActivarDocumentosAnulados(
    toast: ToastService,
    sender: any,
    listas: {
        lstTipoDocumento: any[]
    }
): boolean {
    const { tipdoc, numint } = sender

    if (!validaLista(toast, listas.lstTipoDocumento, tipdoc, 'tipo de documento', 'tipdoc')) return false
    if (!validarVacioAndNull(numint)) {
        toast.warning('Advertencia', 'Debe ingresar un número interno.')
        return false
    }
    return true
}
