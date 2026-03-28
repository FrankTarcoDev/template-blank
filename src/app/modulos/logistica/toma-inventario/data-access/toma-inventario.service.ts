import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { TomaInventarioFiltro } from '../models/toma-inventario-filtro.model';
import { TomaInventarioResponse } from '../models/toma-inventario-response.model';
import { urlErp } from '../../../../shared/utils/general/url';
import { ApiService } from '../../../../shared/data-access/api.service';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { API_MESSAGE } from './api-message';
import { SITUACIONES_TOMA_INVENTARIO } from '../helper/crear-opciones-menu-list';
import { RecursosService } from '@shared/data-access/recursos.service';

const baseUrl = `${urlErp}/toma-inventario`

@Injectable({
    providedIn: 'root'
})
export class TomaInventarioService {

    private api = inject(ApiService)
    private recursos = inject(RecursosService)

    findAll(sender: TomaInventarioFiltro): Observable<TomaInventarioResponse[]> {
        const params = new HttpParams()
            .set('situac', sender.situac)
            .set('fdesde', sender.fdesde)
            .set('fhasta', sender.fhasta)
            .set('codsuc', sender.codsuc)
            .set('codmot', sender.codmot)
            .set('limit', sender.limit ? sender.limit : 100)
            .set('offset', sender.offset ? sender.offset : 0)
        return this.api.get<TomaInventarioResponse[]>(`${baseUrl}/buscar`, params, API_MESSAGE.SEARCH_TOMA_INVENTARIO)
            .pipe(throwIfEmptyArray())
    }

    findByNumint(numint: number): Observable<any> {
        return this.api.get<any>(`${baseUrl}/${numint}`, null, API_MESSAGE.FIND_TOMA_INVENTARIO).pipe(
            map(res => ({
                ...res, situacNombre: res.situac == SITUACIONES_TOMA_INVENTARIO.EMITIDA ? 'Emitida' :
                    res.situac == SITUACIONES_TOMA_INVENTARIO.KARDEX ? 'En kardex' : '', periodo: this.recursos.getPeriodoActual()
            }))
        )
    }
}