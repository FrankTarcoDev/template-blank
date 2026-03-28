import { AlertErrorService, showError, ToastService, validaFecha, validaLista, validarSituacion } from 'ng-components-tsi'
import { ComprobantePercepcionFiltro } from '../models/comprobante-percepcion-filtro.model'
import { HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender'
import { DetallePercepcion } from '../models/comprobante-pecepcion.model'
import { validarVacioAndNull } from 'shared-tsi'

export function validationConsultComprobantePercepcion(
    toast: ToastService,
    sender: ComprobantePercepcionFiltro,
    listas: {
        sucursalesList: any[]
        estadosSunatList: any[]
    }
): boolean {
    const { situac, fdesde, fhasta, codsuc, estadoSunat } = sender

    if (!validarSituacion(toast, situac)) return false
    if (!validaFecha(toast, fdesde, fhasta)) return false
    if (!validaLista(toast, listas.sucursalesList, codsuc, 'sucursal', 'codsuc')) return false
    if (!validaLista(toast, listas.estadosSunatList, estadoSunat, 'estado de envío a SUNAT', 'codest')) return false

    return true
}

export function validationRegisterComprobantePercepcion(dataSender: HeaderDataSender, detalle: DetallePercepcion[], toast: ToastService, alertErrorService: AlertErrorService): boolean {
    const { femisi, serie } = dataSender
    if (!femisi) return showError(toast, 'Debe ingresar una fecha correcta.')
    if (!validarVacioAndNull(serie)) return showError(toast, 'Debe ingresar una serie.')
    const itemsConError = detalle.filter(comp => comp.saldo_percep < comp.percepcion)
    if (itemsConError.length > 0) {
        let mensajeError = 'El valor de la percepción no puede ser mayor al saldo en los siguientes items:<br><ul>'
        itemsConError.forEach(item => {
            const percepcionFormatted = item.percepcion.toFixed(2)
            const saldoFormatted = item.saldo_percep.toFixed(2)
            mensajeError += `<li>Item ${item.numite}: Percepción (${percepcionFormatted}) > Saldo (${saldoFormatted})</li>`
        })
        mensajeError += '</ul>'
        alertErrorService.mostrarModalError(mensajeError)
        return false
    }
    return true
}
