import { showError, ToastService, validaFecha, validaLista, validarSituacion } from 'ng-components-tsi'
import { GuiaRemisionFiltro } from '../models/guia-remision-filtro.model'
import { validarVacioAndNull } from 'shared-tsi'
import { HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender'

export function validationConsultGuiaRemision(
    toast: ToastService,
    sender: GuiaRemisionFiltro,
    listas: {
        sucursalesList: any[]
        vendedoresList: any[]
        motivosList: any[]
        lstEstadosSunat: any[]
    }
): boolean {
    const { situac, fdesde, fhasta, codsuc, codmot, codven, estadoSunat } = sender

    if (!validarSituacion(toast, situac)) return false
    if (!validaFecha(toast, fdesde, fhasta)) return false
    if (!validaLista(toast, listas.sucursalesList, codsuc, 'sucursal', 'codsuc')) return false
    if (!validaLista(toast, listas.vendedoresList, codven, 'vendedor', 'codven')) return false
    if (!validaLista(toast, listas.motivosList, codmot, 'motivo', 'codmot')) return false
    if (!validaLista(toast, listas.lstEstadosSunat, estadoSunat, 'estado de envío a SUNAT', 'codest')) return false

    return true
}

export function validationRegisterGuiaRemision(dataSender: HeaderDataSender, toast: ToastService, validateNumero?: boolean): boolean {
    const { femisi, codmot, serie, codmon, codven, condipag, obligaTransportista, codtrans1, almacenDestino, numero , showAlmacenDestino} = dataSender
    if (!femisi) return showError(toast, 'Debe ingresar una fecha correcta.')
    if (!validarVacioAndNull(codmot)) return showError(toast, 'Debe ingresar un motivo.')
    if (!validarVacioAndNull(serie)) return showError(toast, 'Debe ingresar una serie.')
    if (!validarVacioAndNull(codmon)) return showError(toast, 'Debe ingresar una moneda.')
    if (!validarVacioAndNull(codven)) return showError(toast, 'Debe ingresar un vendedor.')
    if (obligaTransportista && !validarVacioAndNull(codtrans1)) return showError(toast, 'Debe ingresar un transportista.')
    if (showAlmacenDestino && !validarVacioAndNull(almacenDestino)) return showError(toast, 'Debe ingresar un almacén de destino.')
    if (!validarVacioAndNull(condipag)) return showError(toast, 'Debe ingresar una condición de pago.')
    if (validateNumero) if (!validarVacioAndNull(numero) || numero == 0) return showError(toast, 'Debe ingresar un número correcto.')
    return true
}