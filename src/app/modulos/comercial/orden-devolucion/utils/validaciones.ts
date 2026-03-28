import { showError, ToastService, validaFecha, validaLista, validarSituacion } from 'ng-components-tsi'
import { OrdenDevolucionFiltro } from '../models/orden-devolucion-filtro.model'
import { validarVacioAndNull } from 'shared-tsi'
import { FactoresListComercial, HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender'

export function validationConsultOrdenDevolucion(
    toast: ToastService,
    sender: OrdenDevolucionFiltro,
    listas: {
        sucursalesList: any[]
        vendedoresList: any[]
        motivosList: any[]
    }
): boolean {
    const { situac, fdesde, fhasta, codsuc, lugemi, codven } = sender
    if (!validarSituacion(toast, situac)) return false
    if (!validaFecha(toast, fdesde, fhasta)) return false
    if (!validaLista(toast, listas.sucursalesList, codsuc, 'sucursal', 'codsuc')) return false
    if (!validaLista(toast, listas.vendedoresList, codven, 'vendedor', 'codven')) return false
    if (!validaLista(toast, listas.motivosList, lugemi, 'motivo', 'codmot')) return false
    return true
}

const activaValidacionDireccionEnvio = [0, 1]

export function validationRegisterOrdenDevolucion(dataSender: HeaderDataSender, factores: FactoresListComercial, toast: ToastService): boolean {
    const { femisi, codmot, serie, codmon, codven, condipag, fentreg, codenv, obligaTransportista, codtrans1 } = dataSender
    if (!femisi) return showError(toast, 'Debe ingresar una fecha correcta.')
    if (!validarVacioAndNull(codmot)) return showError(toast, 'Debe ingresar un motivo.')
    if (!validarVacioAndNull(serie)) return showError(toast, 'Debe ingresar una serie.')
    if (activaValidacionDireccionEnvio.includes(factores.procesoFacturacion) && !validarVacioAndNull(codenv)) return showError(toast, 'Debe ingresar una dirección de envío.')
    if (!validarVacioAndNull(codmon)) return showError(toast, 'Debe ingresar una moneda.')
    if (!validarVacioAndNull(codven)) return showError(toast, 'Debe ingresar un vendedor.')
    if (obligaTransportista && !validarVacioAndNull(codtrans1)) return showError(toast, 'Debe ingresar un transportista.')
    if (!validarVacioAndNull(condipag)) return showError(toast, 'Debe ingresar una condición de pago.')
    if (!fentreg) return showError(toast, 'Debe ingresar una fecha de entrega.')
    if (femisi > fentreg) return showError(toast, 'La fecha pactada no puede ser menor a la fecha de emisión.')
    return true
}
