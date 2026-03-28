import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { urlErp, urlProduccion } from '../../../../shared/utils/general/url';
import { ApiService } from '../../../../shared/data-access/api.service';
import { map, Observable } from 'rxjs';
import { DocumentoPadre } from '@shared/modals/comercial-logistica/features/md-documento-padre/models/documento-padre.model';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { GuiaInternaServiciosDespachoResponse } from '../models/guia-interna-servicios-despacho-response.model';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { API_MESSAGE } from './api-message';

const urlGuiaInterna = `${urlErp}/guia-interna`
const urlGuiaDespacho = `${urlErp}/guiaDespacho`
const urlGuiaInternaServicios = `${urlErp}/guia-interna-por-servicios`
const urlGuiaInternaProduccion = `${urlProduccion}/guia-interna`

@Injectable({
    providedIn: 'root'
})

export class GuiaInternaServiciosDespachoManagerService {

    private api = inject(ApiService)

    calcularGuiaInterna(sender: DocumentosCab): Observable<any> {
        return this.api.put(`${urlGuiaInterna}/calcular`, sender, null, API_MESSAGE.CALCULATE_GUIA_INTERNA)
    }

    calcularGuiaInternaServicios(sender: DocumentosCab): Observable<any> {
        return this.api.put(`${urlGuiaInternaServicios}/calcular`, sender, null, API_MESSAGE.CALCULATE_GUIA_INTERNA_SERVICIOS)
    }

    calcularGuiaDespacho(sender: DocumentosCab): Observable<any> {
        return this.api.put(`${urlGuiaDespacho}/calcular`, sender, null, API_MESSAGE.CALCULATE_GUIA_DESPACHO)
    }

    enviarKardexGuiaInterna(numint: number) {
        return this.api.put(`${urlGuiaInterna}/${numint}/enviar-kardex`, null, null, API_MESSAGE.SEND_KARDEX_GUIA_INTERNA)
    }

    enviarKardexGuiaInternaServicios(numint: number, enviarCorreo: boolean) {
        const params = new HttpParams()
            .set('enviarCorreo', enviarCorreo)
        return this.api.put(`${urlGuiaInternaServicios}/${numint}/enviar-kardex`, null, params, API_MESSAGE.SEND_KARDEX_GUIA_INTERNA_SERVICIOS)
    }

    enviarKardexGuiaDespacho(numint: number) {
        return this.api.put(`${urlGuiaDespacho}/${numint}/enviar-kardex`, null, null, API_MESSAGE.SEND_KARDEX_GUIA_DESPACHO)
    }

    anularGuiaInterna(numint: number) {
        return this.api.put(`${urlGuiaInterna}/${numint}/anular`, null, null, API_MESSAGE.ANNULAR_GUIA_INTERNA)
    }

    anularGuiaInternaServicios(numint: number) {
        return this.api.put(`${urlGuiaInternaServicios}/${numint}/anular`, null, null, API_MESSAGE.ANNULAR_GUIA_INTERNA_SERVICIOS)
    }

    anularGuiaDespacho(numint: number, comentario: string) {
        const params = new HttpParams()
            .set('comentario', comentario)
        return this.api.put(`${urlGuiaDespacho}/${numint}/anular`, null, params, API_MESSAGE.ANNULAR_GUIA_DESPACHO)
    }

    enviarCorreoGuiaInternaServicios(sender: any) {
        return this.api.post(`${urlGuiaInternaServicios}/enviar-correo`, sender, null, API_MESSAGE.SEND_CORREO_GUIA_INTERNA_SERVICIOS)
    }

    updateFechaGuia(sender: any) {
        return this.api.post(`${urlGuiaInterna}/actualiza-fecha`, sender, null, API_MESSAGE.UPDATE_FECHA_GUIA_INTERNA)
    }

    findEtiquetas(numint: number): Observable<GuiaInternaServiciosDespachoResponse[]> {
        return this.api.get<GuiaInternaServiciosDespachoResponse[]>(`${urlGuiaInterna}/det-etiquetas/${numint}`, null, API_MESSAGE.SEARCH_ETIQUETAS_GUIA_INTERNA)
            .pipe(throwIfEmptyArray())
    }

    findGuiaInternaPendientes(codcli: string, moneda: string, codsuc: number, femisi: string, periodo: number, mes: number, codmot?: number, swincluye?: string) {
        let params = new HttpParams()
            .set('codcli', codcli ?? '')
            .set('moneda', moneda ?? '')
            .set('codsuc', codsuc ?? '')
            .set('femisi', femisi ?? '')
            .set('periodo', periodo ?? '')
            .set('mes', mes ?? '')
            .set('codmot', codmot ?? -1)

        if (swincluye){
            params = params.set('swincluye', swincluye)
        }    
        return this.api.get<DocumentoPadre[]>(`${urlGuiaInterna}/buscar/rel-doc-pendientes`, params, API_MESSAGE.SEARCH_PENDING_GUIA_INTERNA).pipe(
            map(response => response.map(item => ({ ...item, comprobante: `${item.serie} - ${item.numero}` })))
        )
    }

    findGuiasInternasProduccionPendientes(codcli: string, periodo: number, mes: number, codmot: number, moneda: string, codsuc: number) {
        const params = new HttpParams()
            .set('codcli', codcli ?? '')
            .set('periodo', periodo)
            .set('mes', mes)
            .set('codmot', codmot ?? '')
            .set('id', 'I')
            .set('swincluye', 'N')
            .set('moneda', moneda)
            .set('codsuc', codsuc)
        return this.api.get<DocumentoPadre[]>(`${urlProduccion}/guia-interna/buscar/rel-doc-pendientes`, params, API_MESSAGE.SEARCH_PENDING_GUIA_INTERNA_PRODUCCION).pipe(
            map(response => response.map(item => ({ ...item, comprobante: `${item.serie} - ${item.numero}` }))))
    }

    findGuiasInternasServiciosPendientes(codcli: string, periodo: number, mes: number, codmot: number, moneda: string, codsuc: number) {
        const params = new HttpParams()
            .set('codcli', codcli ?? '')
            .set('periodo', periodo)
            .set('mes', mes)
            .set('codmot', codmot ?? '')
            .set('swincluye', 'N')
            .set('moneda', moneda)
            .set('codsuc', codsuc)
        return this.api.get<DocumentoPadre[]>(`${urlGuiaInternaServicios}/buscar/rel-doc-pendientes`, params, API_MESSAGE.SEARCH_PENDING_GUIA_INTERNA_SERVICIOS).pipe(
            map(response => response.map(item => ({ ...item, comprobante: `${item.serie} - ${item.numero}` }))))
    }

    enviarKardexGuiaInternaProduccion(numint: number) {
        return this.api.put(`${urlGuiaInternaProduccion}/${numint}/enviar-kardex`, null, null, API_MESSAGE.SEND_KARDEX_GUIA_INTERNA)
    }
}