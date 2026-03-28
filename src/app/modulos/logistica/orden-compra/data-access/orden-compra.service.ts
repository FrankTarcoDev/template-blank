import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { OrdenCompraFiltro } from '../models/orden-compra-filtro.model';
import { OrdenCompraResponse } from '../models/orden-compra-response.model';
import { urlErp } from '../../../../shared/utils/general/url';
import { ApiService } from '../../../../shared/data-access/api.service';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { calcularTotal } from '@shared/modulos/comercial-logistica/utils/funciones';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/orden-compra`

@Injectable({
    providedIn: 'root'
})

export class OrdenCompraService {

    private api = inject(ApiService)

    findAll(sender: OrdenCompraFiltro): Observable<OrdenCompraResponse[]> {
        const params = new HttpParams()
            .set('situac', sender.situac)
            .set('fdesde', sender.fdesde)
            .set('fhasta', sender.fhasta)
            .set('codsuc', sender.codsuc)
            .set('codven', sender.codven)
            .set('destin', sender.destin)
            .set('lugemi', sender.lugemi)
            .set('codcli', sender.codcli)
            .set('limit', sender.limit ? sender.limit : 100)
            .set('offset', sender.offset ? sender.offset : 0)
        return this.api.get<OrdenCompraResponse[]>(`${baseUrl}/buscar`, params, API_MESSAGE.SEARCH_ORDEN_COMPRA)
            .pipe(throwIfEmptyArray())
    }

    findByNumint(numint: number, all?: boolean): Observable<any> {
        const params = new HttpParams()
            .set('all', all ? all : false)
        return this.api.get<any>(`${baseUrl}/${numint}`, params, API_MESSAGE.FIND_ORDEN_COMPRA).pipe(
            map((res: any) => ({
                ...res,
                detalle: res.detalle.map(det => ({ ...det, total: calcularTotal(det.cantid, det.preuni, det.pordes1, det.pordes2, det.pordes3, det.pordes4) }))
            }))
        )
    }

    save(sender: DocumentosCab): Observable<any> {
        return this.api.post(baseUrl, sender, null, API_MESSAGE.SAVE_ORDEN_COMPRA)
    }

    update(sender: DocumentosCab): Observable<any> {
        return this.api.put(baseUrl, sender, null, API_MESSAGE.UPDATE_ORDEN_COMPRA)
    }
}