
import { AlertConfirmationService, showError, ToastService, validarObligatorio } from "ng-components-tsi";
import { DocumentoRegistroCompras } from "../models/registro-compras-request";
import { formatDecimal, formatFloat, validarVacioAndNull } from "shared-tsi";
import { getLabelImporteRegCompras, LOGICA_DOCUMENTO_ORIGEN, LOGICA_SIN_SERIE, TDOCUMENTOS } from "../utils/constantes";
import { IReferenciaContable } from "../../shared/models/referencia-contable.store.interface";
import { IContabilidad } from "../../shared/models/contabilidad.store.interface";
import { IDocumentoOrigen } from "../models/documento-origen.store.interface";
import { LibrosContables } from "@contabilidad/mantener-asiento/utils/constantes";

export async function sumarImportes(importe:number | string, igv:number| string, base: number | string, nogravado:number | string, isc:number | string, otros_tributos:number | string, icbper:number | string, alert:AlertConfirmationService) {
    const sumar = formatFloat(igv) + formatFloat(base) + formatFloat(nogravado) + formatFloat(isc) + formatFloat(otros_tributos) + formatFloat(icbper)
    const floatImporte = formatFloat(importe)
    const floatSumar = formatFloat(sumar)
    if (floatImporte == floatSumar) return true
    const message = `El importe total del comprobante (<b>${formatDecimal(floatImporte)}</b>) no coincide con la suma de los importes correspondientes a la base imponible, IGV, ISC, entre otros (<b>${formatDecimal(sumar)}</b>).<br><br><b>¿Desea continuar con el registro?</b>`
    return await alert.mostrarModalConfirmacion({texto:message, showTextarea:false})
}

export function validateRegCompras(sd: DocumentoRegistroCompras, enabledCcosto: boolean, enabledSubcco: boolean, enabledProyec: boolean, cn:IContabilidad, enabledRefconta:boolean, rc: IReferenciaContable, dori:IDocumentoOrigen,inputs: any, toast: ToastService): boolean {
    const listConfiguracion = Object.values(inputs).filter((item: any) => item.required)
    if (!validarObligatorio(sd, listConfiguracion, toast)) return false
    
    const {femisi, fvenci, disabledProveedor, tdocum, 
        nserie, numero, moneda, factor, libro, bienser, motivo, importe, concep, } = sd

    const { disabledCuenta, disabledCCosto, disabledSubcco, disabledProyec } = cn    
        
    if(LOGICA_DOCUMENTO_ORIGEN.includes(tdocum as TDOCUMENTOS)){
        if(!dori.tdocum) return showError(toast,'El campo Tipo del documento origen es obligatorio.');
        if(!dori.serie) return showError(toast,'El campo Serie del documento origen es obligatorio.');
        if(!dori.numero) return showError(toast,'El campo Número del documento origen es obligatorio.');
        if(!dori.femisi) return showError(toast,'La fecha de emisión del documento origen es obligatoria.');
    }

    if(!femisi) return showError(toast,'La fecha de emisión es obligatoria.');
    if(!fvenci) return showError(toast,'La fecha de vencimiento es obligatoria.');
    if( femisi > fvenci)return showError(toast,'Fecha de emisión no puede ser mayor que la fecha de vencimiento.');
    if(!disabledProveedor)return showError(toast,'El campo proveedor es requerido.');
    if(!validarVacioAndNull(tdocum)) return showError(toast,'El campo Comprobante es obligatorio.');
    if (!LOGICA_SIN_SERIE.includes(tdocum as TDOCUMENTOS) && !nserie) return showError(toast,'El campo Serie es obligatorio.');
    if (!numero) return showError(toast,'El campo Número es obligatorio.');
    if (!moneda) return showError(toast,'El campo Moneda es obligatorio.');
    if (!validarVacioAndNull(factor)) return showError(toast,'El campo IGV es obligatorio.');
    if (!libro) return showError(toast,'No hay libro, asegurece de configurar el comprobante correctamente.');
    if (LibrosContables.REGISTRO_COMPRAS == libro && !validarVacioAndNull(bienser)) return showError(toast,'El campo Bien o Servicio es obligatorio.');
    if (LibrosContables.HONORARIOS_PROFESIONALES != libro && !validarVacioAndNull(motivo)) return showError(toast,'El campo Motivo es obligatorio.');
    
    if (!importe) {
        const labelImporte = getLabelImporteRegCompras(tdocum as TDOCUMENTOS);
        return showError(toast,`Debe ingresar un ${labelImporte}.`);
    }

    if(!concep) return showError(toast,'El campo Concepto es obligatorio.');
    if(!disabledCuenta) return showError(toast,'El campo Cuenta de gasto es obligatorio.');
    if (enabledCcosto && !disabledCCosto) return showError(toast,'El campo Centro de costo es obligatorio.');
    if (enabledSubcco && !disabledSubcco) return showError(toast,'El campo Subcentro de costo es obligatorio.');
    if (enabledProyec && !disabledProyec) return showError(toast,'El campo Proyecto es obligatorio.');

    if(enabledRefconta){
        if(!rc.disabledClienteRef) return showError(toast,'El campo Interlocutor de la referencia contable es obligatorio.');
        if(!rc.codenv) return showError(toast,'El campo Sede de la referencia contable es obligatorio.');
    }

    return true
}