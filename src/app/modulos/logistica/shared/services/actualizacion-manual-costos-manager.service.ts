import { inject, Injectable } from '@angular/core';
import { urlErp } from '@shared/utils/general/url';
import { ApiService } from '@shared/data-access/api.service';
import { CostoDocumento } from '../models/costo-documento.model';
import { HttpParams } from '@angular/common/http';
import { map } from 'rxjs';
import { DetalleDocumentosCab } from '@shared/models/comercial-logistica/models-comercial-logistica.model';

@Injectable({
    providedIn: 'root'
})

export class ActualizacionManualCostosManagerService {

    readonly api = inject(ApiService)

    findCostoDocumento(numint: number) {
        const params = new HttpParams()
            .set("numint", numint)
        return this.api.get<any>(`${urlErp}/logistica-soporte/actualizacion/costos`, params).pipe(map(res => res.list))
    }

    updateCostoDocumentoCabecera(sender: CostoDocumento) {
        return this.api.put(`${urlErp}/logistica-soporte/actualizacion/costos-documento`, sender)
    }

    updateCostoDocumentoDetalle(sender: DetalleDocumentosCab) {
        return this.api.put(`${urlErp}/logistica-soporte/actualizacion/costos`, sender)
    }
    updateSituacionDocumentoRelacion(numint:number){
        const params = new HttpParams().set('numint', numint)
        return this.api.put(`${urlErp}/logistica-soporte/actualiza-situacion-documentos-relacionados`, null, params)
    }
    enviarCtaCteCPE(numint: number){
        return this.api.put(`${urlErp}/logistica-soporte/enviar-ctacte-cpe/${numint}`)
    }
    enviarCtaCtePercepcion(numint: number){
        return this.api.put(`${urlErp}/logistica-soporte/enviar-ctacte-percepcion/${numint}`)
    }
    updateDatos(sender:any){
        return this.api.put(`${urlErp}/logistica-soporte/actualizacion/data`, sender)
    }
    calculateActualizacionCostos(sender:any){
        return this.api.put(`${urlErp}/logistica-soporte/actualizacion/calcular`, sender)
    }
}