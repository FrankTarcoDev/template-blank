import { showError, ToastService, validaFecha, validaLista, validarSituacion } from 'ng-components-tsi'
import { CotizacionFiltro } from '../models/cotizacion-filtro.model'
import { validarVacioAndNull } from 'shared-tsi'
import { HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender'

export function validationConsultCotizacion(
    toast: ToastService,
    sender: CotizacionFiltro,
    listas: {
        sucursalesList: any[]
        lugarEmisionesList: any[]
        vendedoresList: any[]
    }
): boolean {
    const { situac, fdesde, fhasta, codsuc, lugemi, codven } = sender
    if (!validarSituacion(toast, situac)) return false
    if (!validaFecha(toast, fdesde, fhasta)) return false
    if (!validaLista(toast, listas.sucursalesList, codsuc, 'sucursal', 'codsuc')) return false
    if (!validaLista(toast, listas.lugarEmisionesList, lugemi, 'lugar de emisión', 'codemi')) return false
    if (!validaLista(toast, listas.vendedoresList, codven, 'vendedor', 'codven')) return false
    return true
}

export function validationRegisterCotizacion(dataSender: HeaderDataSender, toast: ToastService): boolean {
    const { femisi, codmot, serie, codmon, codven, condipag, obligaTransportista, codtrans1 } = dataSender
    if (!femisi) return showError(toast, 'Debe ingresar una fecha correcta.')
    if (!validarVacioAndNull(codmot)) return showError(toast, 'Debe ingresar un motivo.')
    if (!validarVacioAndNull(serie)) return showError(toast, 'Debe ingresar una serie.')
    if (!validarVacioAndNull(codmon)) return showError(toast, 'Debe ingresar una moneda.')
    if (!validarVacioAndNull(codven)) return showError(toast, 'Debe ingresar un vendedor.')
    if (obligaTransportista && !validarVacioAndNull(codtrans1)) return showError(toast, 'Debe ingresar un transportista.')
    if (!validarVacioAndNull(condipag)) return showError(toast, 'Debe ingresar una condición de pago.')
    return true
}
