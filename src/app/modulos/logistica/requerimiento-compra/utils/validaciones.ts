import { showError, ToastService, validaFecha, validaLista, validarObligatorio, validarSituacion } from 'ng-components-tsi'
import { RequerimientoCompraFiltro } from '../models/requerimiento-compra-filtro.model'
import { HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender'
import { fechaActual, validarVacioAndNull } from 'shared-tsi'
import { inputsLogistica } from 'modulos/logistica/shared/utils/configuracion'

export function validationConsultRequerimientoCompra(
    toast: ToastService,
    sender: RequerimientoCompraFiltro,
    listas: {
        sucursalesList: any[]
        vendedoresList: any[]
        lugarEmisionesList: any[]
    }
): boolean {
    const { situac, fdesde, fhasta, codsuc, codven, lugemi } = sender

    if (!validarSituacion(toast, situac)) return false
    if (!validaFecha(toast, fdesde, fhasta)) return false
    if (!validaLista(toast, listas.sucursalesList, codsuc, 'sucursal', 'codsuc')) return false
    if (!validaLista(toast, listas.vendedoresList, codven, 'vendedor', 'codven')) return false
    if (!validaLista(toast, listas.lugarEmisionesList, lugemi, 'lugar de emisión', 'codemi')) return false

    return true
}

export function validationRegisterRequerimientoCompra(dataSender: HeaderDataSender, toast: ToastService, referenciaContable: boolean): boolean {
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
