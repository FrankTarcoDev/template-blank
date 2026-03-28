import { showError, ToastService, validaFecha, validaLista, validarObligatorio, validarSituacion } from 'ng-components-tsi'
import { OrdenCompraFiltro } from '../models/orden-compra-filtro.model'
import { HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender'
import { fechaActual, validarVacioAndNull } from 'shared-tsi'
import { inputsLogistica } from 'modulos/logistica/shared/utils/configuracion'

export function validationConsultOrdenCompra(
    toast: ToastService,
    sender: OrdenCompraFiltro,
    listas: {
        sucursalesList: any[]
        vendedoresList: any[]
        destinosList: any[]
    }
): boolean {
    const { situac, fdesde, fhasta, codsuc, codven, destin } = sender

    if (!validarSituacion(toast, situac)) return false
    if (!validaFecha(toast, fdesde, fhasta)) return false
    if (!validaLista(toast, listas.sucursalesList, codsuc, 'sucursal', 'codsuc')) return false
    if (!validaLista(toast, listas.vendedoresList, codven, 'vendedor', 'codven')) return false
    if (!validaLista(toast, listas.destinosList, destin, 'destino', 'value')) return false

    return true
}

export function validationRegisterOrdenCompra(dataSender: HeaderDataSender, toast: ToastService, referenciaContable: boolean): boolean {
    const listConfiguracion = Object.values(inputsLogistica).filter((item: any) => item.required)
    if (!validarObligatorio(dataSender, listConfiguracion, toast)) return false

    const { femisi, tipcam } = dataSender
    if (!femisi || femisi > fechaActual) return showError(toast, 'Debe ingresar una fecha correcta.')
    if (!validarVacioAndNull(tipcam) || tipcam == '0.00') return showError(toast, 'No existe tipo de cambio para la fecha de emisión.')
    if (referenciaContable) {
        if (!validarVacioAndNull(dataSender.referenciaContable.codcli)) return showError(toast, 'Debe ingresar un cliente en referencia contable.')
        if (!validarVacioAndNull(dataSender.referenciaContable.codenv)) return showError(toast, 'Debe ingresar una sede en referencia contable.')
    }
    return true
}

