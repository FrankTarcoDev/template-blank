import { showError, ToastService, validaFecha, validarObligatorio, validarSituacion } from 'ng-components-tsi'
import { GuiaInternaServiciosDespachoFiltro } from '../models/guia-interna-servicios-despacho-filtro.model'
import { HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender'
import { fechaActual, validarVacioAndNull } from 'shared-tsi'
import { validaLista } from '@shared/utils/general/utils-mover-update'
import { keyLogistica } from 'modulos/logistica/shared/utils/constantes'
import { docsWithAlmacenDefecto, docsWithAlmacenDestino } from 'modulos/logistica/shared/ui/cabecera-documento-logistica/utils/configuracion-logistica'
import { inputsLogistica } from 'modulos/logistica/shared/utils/configuracion'

export function validationConsultGuiaInterna(
    toast: ToastService,
    sender: GuiaInternaServiciosDespachoFiltro,
    listas: {
        sucursalesList: any[]
        motivosList: any[]
        rxTipoMotivo: any[]
    }
): boolean {
    const { situac, fdesde, fhasta, codsuc, id, codmot } = sender

    if (!validarSituacion(toast, situac)) return false
    if (!validaFecha(toast, fdesde, fhasta)) return false
    if (!validaLista(toast, listas.sucursalesList, codsuc, 'sucursal', 'codsuc')) return false
    if (!validaLista(toast, listas.motivosList, id, 'motivo', 'codigo')) return false
    if (!validaLista(toast, listas.rxTipoMotivo, codmot, 'tipo de motivo', 'codmot')) return false

    return true
}

export function validationRegisterGuiaInternaDespacho(dataSender: HeaderDataSender, toast: ToastService, almacenesListDefecto: any[], almacenesListDestino: any[], keyDocumento: keyLogistica): boolean {
    const listConfiguracion = Object.values(inputsLogistica).filter((item: any) => item.required && item.key != 'codven')
    if (!validarObligatorio(dataSender, listConfiguracion, toast)) return false

    const { femisi, tipcam, id, almacenDefecto, showAlmacenDestino, almacenDestino, validaObligaOcFacGuia, ordCompra, factura, gremision } = dataSender
    if (!femisi || femisi > fechaActual) return showError(toast, 'Debe ingresar una fecha correcta.')
    if (!validarVacioAndNull(tipcam) || tipcam == '0.00') return showError(toast, 'No existe tipo de cambio para la fecha de emisión.')
    if (docsWithAlmacenDefecto.includes(keyDocumento)) {
        if (!validarVacioAndNull(almacenDefecto)) return showError(toast, 'Debe ingresar un almacén de defecto.')
        if (!validaLista(toast, almacenesListDefecto, almacenDefecto, 'almacén defecto', 'codalm', true)) return false
    }
    if (docsWithAlmacenDestino.includes(keyDocumento)) {
        if (id != 'I' && showAlmacenDestino) {
            if (!validarVacioAndNull(almacenDestino)) return showError(toast, 'Debe ingresar un almacén de destino.')
            if (!validaLista(toast, almacenesListDestino, almacenDestino, 'almacén destino', 'codalm', true)) return false
        }
    }
    if (validaObligaOcFacGuia) {
        if (!validarVacioAndNull(ordCompra)) return showError(toast, 'Debe ingresar una OC.')
        if (!validarVacioAndNull(factura)) return showError(toast, 'Debe ingresar una factura.')
        if (!validarVacioAndNull(gremision)) return showError(toast, 'Debe ingresar un guía de remisión.')
    }
    return true
}