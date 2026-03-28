import { ToastService, validaFecha, validarSituacion } from 'ng-components-tsi'
import { CpeAnticiposClienteFiltro } from '../models/cpe-anticipos-cliente-filtro.model'

export function validationConsultCpeAnticiposCliente(
    toast: ToastService,
    sender: CpeAnticiposClienteFiltro
): boolean {
    const { situac, ftodos, fdesde, fhasta } = sender

    if (!validarSituacion(toast, situac)) return false
    if (!ftodos && !validaFecha(toast, fdesde, fhasta)) return false

    return true
}
