import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { API_MESSAGE } from './api-message';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp, urlReport } from '@shared/utils/general/url';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { FormDataModel } from '@comercial/shared/models/form-data.model';

@Injectable({
    providedIn: 'root'
})

export class KanbanManagerService {

    private api = inject(ApiService)

    findDetalleKanban(codkan: string, tipinv: number, codalm: number) {
        const params = new HttpParams()
            .set('codkan', codkan ?? '')
            .set('tipinv', tipinv ?? '')
            .set('codalm', codalm ?? '')
        return this.api.get<any[]>(`${urlErp}/kanban/detalle/buscar`, params, API_MESSAGE.SEARCH_DETAILS_KANBAN)
            .pipe(throwIfEmptyArray())
    }

    findKanbanPendientes() {
        return this.api.get<any[]>(`${urlErp}/kanban/buscar-pendientes`, null, API_MESSAGE.SEARCH_KANBAN_PENDING)
            .pipe(throwIfEmptyArray())
    }

    findDetalleKanbanPendientes(codkan: string, tipinv: number, codalm: number, swreqoc: string) {
        const params = new HttpParams()
            .set('codkan', codkan ?? '')
            .set('tipinv', tipinv ?? '')
            .set('codalm', codalm ?? '')
            .set('swreqoc', swreqoc ?? '')
        return this.api.get<any[]>(`${urlErp}/kanban/detalle/buscar-pendientes`, params, API_MESSAGE.SEARCH_DETAILS_KANBAN_PENDING)
            .pipe(throwIfEmptyArray(), map(resp => resp.map(item => ({ ...item, canti: item.stockped ?? 0, piezas: item.stockped ?? 0, largo: 1 }))))
    }

    registerDetalle(sender: any) {
        return this.api.post(`${urlErp}/kanban/detalle`, sender)
    }

    updateDetalle(sender: any) {
        return this.api.put(`${urlErp}/kanban/detalle`, sender)
    }

    deleteDetalle(codkan: string, tipinv: number, codalm: number, codart: string) {
        const params = new HttpParams()
            .set('tipinv', tipinv ?? '')
            .set('codalm', codalm ?? '')
            .set('codart', codart ?? '')
        return this.api.delete(`${urlErp}/kanban/${codkan}/detalle`, params)
    }

    importDetalleKanban(sender: FormDataModel, codkan: string, tipinv: number, codalm: number): Observable<Blob> {
        const params = new HttpParams()
            .set('tipinv', tipinv ?? '')
            .set('codalm', codalm ?? '')

        let formData: FormData = new FormData()
        formData.append('file', sender.file)
        formData.append('ruc', sender.ruc)
        formData.append('razonc', sender.razonc)
        formData.append('nombrearchivo', sender.nombrearchivo)
        return this.api.put(`${urlReport}/kanban/${codkan}/detalle/importa-excel`, formData, params)
    }
}