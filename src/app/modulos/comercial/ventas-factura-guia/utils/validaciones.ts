import { showError, ToastService, validaFecha, validaLista, validarSituacion } from 'ng-components-tsi'
import { VentasFacturaGuiaFiltro } from '../models/ventas-factura-guia-filtro.model'
import { FactoresListComercial, HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender'
import { validarVacioAndNull } from 'shared-tsi'
import { ComprobanteOrigen } from '@shared/modulos/comercial-logistica/models/documentos-cab-auxiliares.model'
import { DecimalPipe } from '@angular/common'

export function validationConsultVentasFacturaGuia(
    toast: ToastService,
    sender: VentasFacturaGuiaFiltro,
    listas: {
        sucursalesList: any[]
        lugarEmisionesList: any[]
        vendedoresList: any[]
        destinosVentaList: any[]
        lstTipoDocumento: any[]
        motivosList: any[]
        lstEstadosSunat: any[]
    }
): boolean {
    const { situac, fdesde, fhasta, destino, codsuc, tipdoc, lugemi, codmot, codven, estadoSunat } = sender

    if (!validarSituacion(toast, situac)) return false
    if (!validaFecha(toast, fdesde, fhasta)) return false
    if (!validaLista(toast, listas.sucursalesList, codsuc, 'sucursal', 'codsuc')) return false
    if (!validaLista(toast, listas.lugarEmisionesList, lugemi, 'lugar de emisión', 'codemi')) return false
    if (!validaLista(toast, listas.vendedoresList, codven, 'vendedor', 'codven')) return false
    if (!validaLista(toast, listas.destinosVentaList, destino, 'destino de venta', 'value')) return false
    if (!validaLista(toast, listas.lstTipoDocumento, tipdoc, 'tipo de documento', 'tipdoc')) return false
    if (!validaLista(toast, listas.motivosList, codmot, 'motivo', 'codmot')) return false
    if (!validaLista(toast, listas.lstEstadosSunat, estadoSunat, 'estado de envío a SUNAT', 'codest')) return false

    return true
}
export function validationRegisterVentasFacturaGuia(dataSender: HeaderDataSender, factores: FactoresListComercial, toast: ToastService, size: number ,validateNumero?: boolean): boolean {
    const { codmot, serie, codmon, codven, condipag, numero } = dataSender
    if (!codmot) return showError(toast, 'Debe ingresar un motivo.')
    if (!serie) return showError(toast, 'Debe ingresar una serie.')
    if (!codmon) return showError(toast, 'Debe ingresar una moneda.')
    if (!validarVacioAndNull(codven)) return showError(toast, 'Debe ingresar un vendedor.')
    if (!validarVacioAndNull(condipag)) return showError(toast, 'Debe ingresar una condición de pago.')
    if (!validarIgvOrigen(dataSender?.comprobanteOrigen, toast)) return false
    if (validateNumero && (!validarVacioAndNull(numero) || numero == 0)) return showError(toast, 'Debe ingresar un número correcto.')
    return true
}

function validarIgvOrigen(origen: ComprobanteOrigen, toast: ToastService): boolean {
    if (!origen?.tipdoc) return true;
    const porigv = origen?.porigv;
    if (!porigv) {
        return showError(toast, 'El IGV % del comprobante de origen es requerido.');
    }
    const porigvStr = String(porigv);
    if (porigvStr.startsWith('0.')) {
        return showError(toast, 'El IGV % del comprobante origen debe ingresarse en formato porcentual, no decimal');
    }
    if (Number(porigv) < 10) {
        return showError(toast, 'El campo "IGV %" debe tener al menos dos dígitos.');
    }
    return true;
}

export function validarImporteVencimiento(dataSender: HeaderDataSender, toast: ToastService , isVisibleVencimientos: boolean, importeTotal: number, decimalPipe: DecimalPipe): boolean {
    const {tipdoc, codmon} = dataSender;

    if(tipdoc == 7) return true;

    if(!isVisibleVencimientos) return true;

    const totalVencimientos = dataSender.diasLetras?.reduce((acc, curr) => acc + (Number(curr.importe) || 0), 0) || 0;

    if(!importeTotal){
        return showError(toast, `El importe total del documento debe ser mayor a (${decimalPipe.transform(importeTotal, "0.2-2")} ${codmon})`);
    }
    
    if(totalVencimientos > importeTotal){
        return showError(toast,`El importe total de las letras (${decimalPipe.transform(totalVencimientos, "0.2-2")} ${codmon}) no puede ser mayor al importe total del documento (${decimalPipe.transform(importeTotal, "0.2-2")} ${codmon})`);
    }

    return true
}
