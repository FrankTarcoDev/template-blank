import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { GuiaInternaServiciosDespachoFiltro } from '../models/guia-interna-servicios-despacho-filtro.model';
import { GuiaInternaServiciosDespachoResponse } from '../models/guia-interna-servicios-despacho-response.model';
import { urlErp, urlProduccion } from '../../../../shared/utils/general/url';
import { ApiService } from '../../../../shared/data-access/api.service';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { calcularTotal } from '@shared/modulos/comercial-logistica/utils/funciones';
import { API_MESSAGE } from './api-message';

const urlGuiaInterna = `${urlErp}/guia-interna`
const urlGuiaDespacho = `${urlErp}/guiaDespacho`
const urlGuiaInternaServicios = `${urlErp}/guia-interna-por-servicios`

@Injectable({
    providedIn: 'root'
})

export class GuiaInternaServiciosDespachoService {

    private api = inject(ApiService)

    findAllGuiaInterna(sender: GuiaInternaServiciosDespachoFiltro): Observable<GuiaInternaServiciosDespachoResponse[]> {
        const idParam = sender.id == -1 ? '' : sender.id
        const params = new HttpParams()
            .set('situac', sender.situac)
            .set('fdesde', sender.fdesde)
            .set('fhasta', sender.fhasta)
            .set('codsuc', sender.codsuc)
            .set('id', idParam)
            .set('codmot', sender.codmot)
            .set('codven', sender.codven)
            .set('lugemi', sender.lugemi)
            .set('codcli', sender.codcli)
            .set('limit', sender.limit ? sender.limit : 100)
            .set('offset', sender.offset ? sender.offset : 0)
        return this.api.get<GuiaInternaServiciosDespachoResponse[]>(`${urlGuiaInterna}/buscar`, params, API_MESSAGE.SEARCH_GUIA_INTERNA)
            .pipe(throwIfEmptyArray())
    }

    findAllGuiaInternaServicios(sender: GuiaInternaServiciosDespachoFiltro): Observable<GuiaInternaServiciosDespachoResponse[]> {
        const idParam = sender.id == -1 ? '' : sender.id
        const params = new HttpParams()
            .set('situac', sender.situac)
            .set('fdesde', sender.fdesde)
            .set('fhasta', sender.fhasta)
            .set('codsuc', sender.codsuc)
            .set('id', idParam)
            .set('codmot', sender.codmot)
            .set('codven', sender.codven)
            .set('lugemi', sender.lugemi)
            .set('codcli', sender.codcli)
            .set('limit', sender.limit ? sender.limit : 100)
            .set('offset', sender.offset ? sender.offset : 0)
        return this.api.get<GuiaInternaServiciosDespachoResponse[]>(`${urlGuiaInternaServicios}/buscar`, params, API_MESSAGE.SEARCH_GUIA_INTERNA_SERVICIOS)
            .pipe(throwIfEmptyArray())
    }

    findAllGuiaDespacho(sender: GuiaInternaServiciosDespachoFiltro): Observable<GuiaInternaServiciosDespachoResponse[]> {
        const idParam = sender.id == -1 ? '' : sender.id
        const params = new HttpParams()
            .set('situac', sender.situac)
            .set('fdesde', sender.fdesde)
            .set('fhasta', sender.fhasta)
            .set('codsuc', sender.codsuc)
            .set('id', idParam)
            .set('codmot', sender.codmot)
            .set('codven', sender.codven)
            .set('lugemi', sender.lugemi)
            .set('codcli', sender.codcli)
            .set('limit', sender.limit ? sender.limit : 100)
            .set('offset', sender.offset ? sender.offset : 0)
        return this.api.get<GuiaInternaServiciosDespachoResponse[]>(`${urlGuiaDespacho}/buscar`, params, API_MESSAGE.SEARCH_GUIA_DESPACHO)
            .pipe(throwIfEmptyArray())
    }

    findByNumintGuiaInterna(numint: number, all?: boolean): Observable<any> {
        const params = new HttpParams()
            .set('all', all ? all : false)
        return this.api.get<any>(`${urlGuiaInterna}/${numint}`, params, API_MESSAGE.FIND_GUIA_INTERNA).pipe(
            map((res: any) => ({
                ...res,
                detalle: res.detalle.map(det => ({ ...det, total: calcularTotal(det.cantid, det.preuni, det.pordes1, det.pordes2, det.pordes3, det.pordes4) }))
            }))
        )
    }

    findByNumintGuiaInternaProduccion(numint: number, all?: boolean): Observable<any> {
        const params = new HttpParams()
            .set('all', all ? all : false)
        return this.api.get<any>(`${urlProduccion}/guia-interna/${numint}`, params, API_MESSAGE.FIND_GUIA_INTERNA_PRODUCCION).pipe(
            map((res: any) => ({
                ...res,
                detalle: res.detalle.map(det => ({ ...det, total: calcularTotal(det.cantid, det.preuni, det.pordes1, det.pordes2, det.pordes3, det.pordes4) }))
            }))
        )
    }

    saveGuiaInterna(sender: DocumentosCab): Observable<any> {
        return this.api.post(urlGuiaInterna, sender, null, API_MESSAGE.SAVE_GUIA_INTERNA)
    }

    saveGuiaInternaServicios(sender: DocumentosCab): Observable<any> {
        return this.api.post(urlGuiaInternaServicios, sender, null, API_MESSAGE.SAVE_GUIA_INTERNA_SERVICIOS)
    }

    saveGuiaDespacho(sender: DocumentosCab): Observable<any> {
        return this.api.post(urlGuiaDespacho, sender, null, API_MESSAGE.SAVE_GUIA_DESPACHO)
    }
}