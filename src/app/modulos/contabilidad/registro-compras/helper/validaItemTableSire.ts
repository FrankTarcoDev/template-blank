import { validarVacioAndNull } from "shared-tsi";
import { RegistroComprasResponse } from "../models/registro-compras-response";
import { LOGICA_DOCUMENTO_ORIGEN, LOGICA_SIN_SERIE, TDOCUMENTOS } from "../utils/constantes";
import { LibrosContables } from "@contabilidad/mantener-asiento/utils/constantes";
import { SITUACIONES_COMPRA_SIRE } from "../features/md-registro-compras-sire-simple/md-registro-compras-sire-simple.component";

export function validaItemTableSire(sd: RegistroComprasResponse, enabledCcosto:boolean, enabledSubcco:boolean, 
    enabledProyec:boolean, enabledRefConta:boolean): string[] {
    let errors:string[] = []

    if(sd.situac == SITUACIONES_COMPRA_SIRE.DESACTIVADO) return errors

    const {femisi, fvenci, tdocum, 
        nserie, numero, moneda, factor, libro, bienser, motivo, concep, 
        tdocumori,nserieori, numeroori, femisiori, codpro, disabledCtagasto, disabledCCosto, disabledSubcco, disabledProyec, codclir, codenv } = sd

    if(LOGICA_DOCUMENTO_ORIGEN.includes(tdocum as TDOCUMENTOS)){
            if(!tdocumori) errors.push('El campo Tipo del documento origen es obligatorio.')
            if(!nserieori) errors.push('El campo Serie del documento origen es obligatorio.');
            if(!numeroori) errors.push('El campo Número del documento origen es obligatorio.');
            if(!femisiori) errors.push('La fecha de emisión del documento origen es obligatoria.');
    }

    if(!femisi) errors.push('La fecha de emisión es obligatoria.');
    if(!fvenci) errors.push('La fecha de vencimiento es obligatoria.');
    if( femisi > fvenci) errors.push('Fecha de emisión no puede ser mayor que la fecha de vencimiento.');
    if(!codpro) errors.push('El campo proveedor es requerido.');
    if(!validarVacioAndNull(tdocum)) errors.push('El campo Comprobante es obligatorio.');
    if (!LOGICA_SIN_SERIE.includes(tdocum as TDOCUMENTOS) && !nserie) errors.push('El campo Serie es obligatorio.');
    if (!numero) errors.push('El campo Número es obligatorio.');
    if (!moneda) errors.push('El campo Moneda es obligatorio.');
    if (!validarVacioAndNull(factor)) errors.push('El campo IGV es obligatorio.');
    if (!libro) errors.push('No hay libro, asegurece de configurar el comprobante correctamente.');
    if (LibrosContables.REGISTRO_COMPRAS == libro && !validarVacioAndNull(bienser)) errors.push('El campo Bien o Servicio es obligatorio.');
    if (LibrosContables.HONORARIOS_PROFESIONALES != libro && !validarVacioAndNull(motivo)) errors.push('El campo Motivo es obligatorio.')
    
    if(!concep) errors.push('El campo Concepto es obligatorio.');
    if(!disabledCtagasto) errors.push('El campo Cuenta de gasto es obligatorio.');
    if (enabledCcosto && !disabledCCosto) errors.push('El campo Centro de costo es obligatorio.');
    if (enabledSubcco && !disabledSubcco) errors.push('El campo Subcentro de costo es obligatorio.');
    if (enabledProyec && !disabledProyec) errors.push('El campo Proyecto es obligatorio.');
    
    if(enabledRefConta){
        if(!codclir) errors.push('El campo Interlocutor de la referencia contable es obligatorio.');
        if(!codenv) errors.push('El campo Sede de la referencia contable es obligatorio.');
    }
    return errors


}