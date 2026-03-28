import { AlertConfirmationService, showError, ToastService, validaFecha, validaLista, validarSituacion } from 'ng-components-tsi'
import { OrdenPedidoFiltro } from '../models/orden-pedido-filtro.model'
import { FactoresListComercial, HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender'
import { formatDateToDDMMYYYY, validarVacioAndNull } from 'shared-tsi'
import { agregarDias } from '@shared/modulos/comercial-logistica/utils/funciones'
import { DetalleDocumentosCab } from '@shared/models/comercial-logistica/models-comercial-logistica.model'

export function validationConsultOrdenPedido(
    toast: ToastService,
    sender: OrdenPedidoFiltro,
    listas: {
        sucursalesList: any[]
        vendedoresList: any[]
        motivosList: any[]
        estadosList: any[]
    }
): boolean {
    const { situac, fdesde, fhasta, codsuc, lugemi, codven, codestado } = sender

    if (!validarSituacion(toast, situac)) return false
    if (!validaFecha(toast, fdesde, fhasta)) return false
    if (!validaLista(toast, listas.sucursalesList, codsuc, 'sucursal', 'codsuc')) return false
    if (!validaLista(toast, listas.vendedoresList, codven, 'vendedor', 'codven')) return false
    if (!validaLista(toast, listas.motivosList, lugemi, 'motivo', 'codmot')) return false
    if (!validaLista(toast, listas.estadosList, codestado, 'estado', 'value')) return false

    return true
}

const activaValidacionDireccionEnvio = [0, 1]

export function validationRegisterOrdenPedido(dataSender: HeaderDataSender, factores: FactoresListComercial, toast: ToastService): boolean {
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

    const minimoDiasEntrega = factores.diaAdicionalFEntregaOP ?? 0
    const fechaRecomendada = agregarDias(femisi, minimoDiasEntrega)
    if (minimoDiasEntrega && fentreg < fechaRecomendada) return showError(toast, `La fecha pactada debe ser como mínimo, el ${formatDateToDDMMYYYY(fechaRecomendada)}`)
    return true
}

export function validaClasesDetalleObligatorias(detalle:DetalleDocumentosCab[], alertConfirmation: AlertConfirmationService): boolean {
    const detalleSinMock = detalle.filter(item => item.codart && item.codart.trim() !== '')
    for (const element of detalleSinMock) {
      if(element.tipinv != 2) {
        continue;
      }
      const clasesObligatorias =element.clases? element.clases.filter(clase => clase.obliga === 'S'):[];
      if (clasesObligatorias.length === 0) {
        continue;
      }
  
      const tipoPropMap = {
        swcodigo: 'codigo',
        vchar: 'vchar',
        vdate: 'vdate',
        ventero: 'ventero',
        vreal: 'vreal',
        vstrg: 'vstrg',
        vtime: 'vtime'
      };
  
      let clasesIncompletas = [];
  
      for (const claseObligatoria of clasesObligatorias) {
        const propiedad = tipoPropMap[claseObligatoria.tipo];
  
        if (propiedad && !claseObligatoria[propiedad]) {
          clasesIncompletas.push(`${claseObligatoria.desclase.charAt(0).toUpperCase() + claseObligatoria.desclase.slice(1).toLowerCase()}`);
        }
      }
  
      if (clasesIncompletas.length > 0) {
        let mensaje = `<b>El item ${element.positi} tiene las siguientes clases obligatorias incompletas: <br>
        ${clasesIncompletas.join(', ')}.</b>`;
        if(clasesIncompletas.length == 1){
          mensaje = `<b>El item ${element.positi} tiene la siguiente clase obligatoria incompleta: <br>
          ${clasesIncompletas.join(', ')}.</b>`;
        }
        alertConfirmation.mostrarModalConfirmacion({ texto: mensaje, showTextarea: false, mostrarCancelar: false });
        return false;
      }
     
    }
    return true;
}