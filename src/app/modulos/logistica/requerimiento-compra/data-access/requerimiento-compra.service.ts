import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { RequerimientoCompraResponse } from '../models/requerimiento-compra-response.model';
import { RequerimientoCompraFiltro } from '../models/requerimiento-compra-filtro.model';
import { urlErp } from '../../../../shared/utils/general/url';
import { ApiService } from '../../../../shared/data-access/api.service';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { calcularTotal } from '@shared/modulos/comercial-logistica/utils/funciones';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/requerimiento-compra`

@Injectable({
    providedIn: 'root'
})

export class RequerimientoCompraService {

    private api = inject(ApiService)

    findAll(sender: RequerimientoCompraFiltro): Observable<RequerimientoCompraResponse[]> {
        const params = new HttpParams()
            .set('situac', sender.situac)
            .set('fdesde', sender.fdesde)
            .set('fhasta', sender.fhasta)
            .set('codsuc', sender.codsuc)
            .set('codven', sender.codven)
            .set('lugemi', sender.lugemi)
            .set('codcli', sender.codcli)
            .set('limit', sender.limit ? sender.limit : 100)
            .set('offset', sender.offset ? sender.offset : 0)
        return this.api.get<RequerimientoCompraResponse[]>(`${baseUrl}/buscar`, params, API_MESSAGE.SEARCH_REQUERIMIENTO_COMPRA)
            .pipe(throwIfEmptyArray())
    }

    findByNumint(numint: number, all?: boolean): Observable<any> {
        const params = new HttpParams()
            .set('all', all ? all : false)
        return this.api.get<any>(`${baseUrl}/${numint}`, params, API_MESSAGE.FIND_REQUERIMIENTO_COMPRA).pipe(
            map((res: any) => ({
                ...res,
                detalle: res.detalle.map(det => ({ ...det, total: calcularTotal(det.cantid, det.preuni, det.pordes1, det.pordes2, det.pordes3, det.pordes4) }))
            }))
        )
    }

    findByNumintImportacion(numint: number, all?: boolean): Observable<any> {
        const params = new HttpParams()
            .set('all', all ? all : false)
        return this.api.get<any>(`${urlErp}/importacion-req-compra/${numint}`, params, API_MESSAGE.FIND_REQUERIMIENTO_COMPRA_IMPORTACION).pipe(
            map((res: any) => ({
                ...res,
                detalle: res.detalle.map(det => ({ ...det, total: calcularTotal(det.cantid, det.preuni, det.pordes1, det.pordes2, det.pordes3, det.pordes4) }))
            }))
        )
    }

    save(sender: DocumentosCab): Observable<any> {
        return this.api.post(baseUrl, sender, null, API_MESSAGE.SAVE_REQUERIMIENTO_COMPRA)
    }

    update(sender: DocumentosCab): Observable<any> {
        return this.api.put(baseUrl, sender, null, API_MESSAGE.UPDATE_REQUERIMIENTO_COMPRA)
    }
}
