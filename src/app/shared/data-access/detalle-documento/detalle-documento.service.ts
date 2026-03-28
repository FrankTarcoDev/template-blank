import { inject, Injectable } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { DocumentoResponse } from '../../models/detalle-documento/documento-response.model';
import { urlErp } from '@shared/utils/general/url';
import { ApiService } from '../api.service';
import { API_MESSAGE } from './api-message';
import { throwIfEmptyArray } from 'ng-components-tsi';

@Injectable({
    providedIn: 'root'
})

export class DetalleDocumentoService {

    private api = inject(ApiService)

    getDocumentoByNumint(numint: number, incMateriales?: boolean): Observable<DocumentoResponse> {
        const params = new HttpParams()
            .set('all', true)
            .set('incMateriales', incMateriales ?? true)
        return this.api.get<DocumentoResponse>(`${urlErp}/documento-generico/${numint}`, params, API_MESSAGE.FIND_DOCUMENTO_BY_NUMINT)
    }

    getDocumentoBySerieNumero(serie: string, numdoc: number): Observable<DocumentoResponse[]> {
        const params = new HttpParams()
            .set('serie', serie)
            .set('numdoc', numdoc)
        return this.api.get<DocumentoResponse[]>(`${urlErp}/documento-generico/v2/obtener`, params, API_MESSAGE.FIND_DOCUMENTO_BY_SERIE_NUMERO)
    }

    getCorrelativoDocumento(tipdoc: number, serie: string): Observable<any> {
        const params = new HttpParams()
            .set('tipdoc', tipdoc)
            .set('serie', serie)
        return this.api.get<any>(`${urlErp}/documentoCab/obtener-ultimo-nro-documento`, params, API_MESSAGE.GET_CORRELATIVO_DOCUMENTO)
    }

    updateClases(numint: number, clasesCab: any[]): Observable<any> {
        return this.api.post(`${urlErp}/documentoCab-clase/${numint}`, clasesCab, null, API_MESSAGE.UPDATE_CLASES)
    }

    updateProyecto(sender: any): Observable<any> {
        return this.api.put(`${urlErp}/documentoCab`, sender, null, API_MESSAGE.UPDATE_PROYECTO)
    }

    updateGlosa(sender: any): Observable<any> {
        return this.api.put(`${urlErp}/documentoCab/editar/glosa-fecter`, sender, null, API_MESSAGE.UPDATE_GLOSA)
    }
    generarAsientoVentaPorDocumento(numint: number): Observable<any> {
        return this.api.post(`${urlErp}/asiento-contable/generar-por-documento`, { numint }, null, API_MESSAGE.GENERAR_ASIENTO)
    }
    getByIdLite(numint: number): Observable<any>{
        return this.api.get(`${urlErp}/guia-remision/${numint}/lite`, null, API_MESSAGE.FIND_BY_ID_LITE)
    }
    updateDireccEnvioTransportista(sender:any): Observable<any>{
     return this.api.put(`${urlErp}/guia-remision/actualiza/direccEnvio-transportista`, sender, null, API_MESSAGE.UPDATE_DIRECCION_ENVIO)
    }
    updatePesoYBultos(sender:any): Observable<any>{
       return this.api.put(`${urlErp}/kardex/actualiza-peso-bultos`, sender, null, API_MESSAGE.UPDATE_PESO_BULTOS)
    }
    updateOrdenCompra(sender:any):Observable<any>{
       return this.api.put(`${urlErp}/ordenPedido/actualiza/orden-compra`, sender, null, API_MESSAGE.UPDATE_ORDEN_COMPRA)
    }
    getDireccionesByCliente(codcli: string) {
    return this.api.get<any[]>(`${urlErp}/cliente/${codcli}/direcciones-envio`, null, API_MESSAGE.FIND_DIRECCIONES_BY_CLIENTE)
        .pipe(throwIfEmptyArray(),
        map((res: any) => res.list)
        )
    }
}
