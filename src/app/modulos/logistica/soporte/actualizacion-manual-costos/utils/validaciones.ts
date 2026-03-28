import { ToastService, validaFecha, validaLista } from 'ng-components-tsi'
import { ActualizacionManualCostos } from '../models/actualizacion-manual-costos-filtro.model'

export function validationActualizacionManualCostos(
    toast: ToastService,
    sender: ActualizacionManualCostos,
    listas: {
        sucursalesList: any[]
        motivosList: any[]
    }
): boolean {
    const { fdesde, fhasta, codsuc, codmot } = sender

    if (!validaFecha(toast, fdesde, fhasta)) return false
    if (!validaLista(toast, listas.sucursalesList, codsuc, 'sucursal', 'codsuc')) return false
    if (!validaLista(toast, listas.motivosList, codmot, 'motivo', 'codmot')) return false

    return true
}