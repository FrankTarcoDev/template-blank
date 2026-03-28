import { ToastService, validaFecha, validaLista, validarSituacion } from 'ng-components-tsi'
import { TomaInventarioFiltro } from '../models/toma-inventario-filtro.model'

export function validationConsultaTomaInventario(
    toast: ToastService,
    sender: TomaInventarioFiltro,
    listas: {
        sucursalesList: any[]
    }
): boolean {
    const { situac, fdesde, fhasta, codsuc } = sender

    if (!validarSituacion(toast, situac)) return false
    if (!validaFecha(toast, fdesde, fhasta)) return false
    if (!validaLista(toast, listas.sucursalesList, codsuc, 'sucursal', 'codsuc')) return false

    return true
}
