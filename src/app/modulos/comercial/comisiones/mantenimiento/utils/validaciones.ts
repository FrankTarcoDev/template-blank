import { ToastService, validaFecha, validaLista, validarSituacion } from 'ng-components-tsi'
import { ComisionesMensualesVendedorFiltro } from '../models/comisiones-mensuales-vendedor-filtro.model'

export function validationConsultComisionesMensualesVendedor(
    toast: ToastService,
    sender: ComisionesMensualesVendedorFiltro,
    listas: {
        sucursalesList: any[]
        lugarEmisionesList: any[]
        vendedoresList: any[]
        lstTipoDocumento: any[]
        motivosList: any[]
    }
): boolean {
    const { situac, fdesde, fhasta, codsuc, tipdoc, lugemi, codmot, codven } = sender

    if (!validarSituacion(toast, situac)) return false
    if (!validaFecha(toast, fdesde, fhasta)) return false
    if (!validaLista(toast, listas.sucursalesList, codsuc, 'sucursal', 'codsuc')) return false
    if (!validaLista(toast, listas.lugarEmisionesList, lugemi, 'lugar de emisión', 'codemi')) return false
    if (!validaLista(toast, listas.vendedoresList, codven, 'vendedor', 'codven')) return false
    if (!validaLista(toast, listas.lstTipoDocumento, tipdoc, 'tipo de documento', 'tipdoc')) return false
    if (!validaLista(toast, listas.motivosList, codmot, 'motivo', 'codmot')) return false

    return true
}

export function validationsCambiarVendedor(
    toast: ToastService,
    sender: any,
    listas: {
        vendedoresList: any[]
    }
): boolean {
    const { codvennuevo } = sender

    if (!validaLista(toast, listas.vendedoresList, codvennuevo, 'vendedor', 'codven')) return false

    return true
}
