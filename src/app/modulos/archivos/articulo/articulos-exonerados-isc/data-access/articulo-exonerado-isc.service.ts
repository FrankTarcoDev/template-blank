import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiService } from '@shared/data-access/api.service';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { urlErp } from '@shared/utils/general/url';

@Injectable({
    providedIn: 'root'
})

export class ArticuloExoneradoIscService {

    private api = inject(ApiService)

    findArticuloIsc(tipinv: number, descri: string): Observable<any[]> {
        const params = new HttpParams()
            .set('tipinv', tipinv ? tipinv : '')
            .set('descri', descri ? '%' + descri + '%' : '%%')
            .set('limit', 100)
            .set('offset', '0')
        return this.api.get<any[]>(`${urlErp}/articulo-isc/${tipinv}/buscar`, params)
            .pipe(
                map(list =>
                    list.map(item => ({
                        ...item,
                        articulo: `${item.codart} - ${item.desart}`,
                        tipoISC: item.tipisc == '01' ? '01-Sistema de valor (%)' : item.tipisc == '02' ? '02-Sistema de precios de venta al público (%)' : item.tipisc == '03' ? '03-Aplicación al monto fijo' : ''
                    }))
                ),
                throwIfEmptyArray()
            )
    }

    findArticuloExonerado(tipinv: number, codsuc: number): Observable<any> {
        const params = new HttpParams()
            .set('tipinv', tipinv ? tipinv : '')
            .set('codsuc', codsuc ? codsuc : '')
        return this.api.get(`${urlErp}/articulo-exonerado/buscar`, params).pipe(map((res: any) => res.list), throwIfEmptyArray())
    }

    registerIsc(sender: any) {
        return this.api.post(`${urlErp}/articulo-isc/insert-masivo`, sender)
    }

    registerExonerado(sender: any) {
        return this.api.post(`${urlErp}/articulo-exonerado`, sender)
    }

    updateIsc(sender: any) {
        return this.api.put(`${urlErp}/articulo-isc`, sender)
    }

    deleteIsc(tipinv: number, codart: string) {
        return this.api.delete(`${urlErp}/articulo-isc/${tipinv}/${codart}`)
    }

    deleteExonerado(tipinv: number, codart: string, codsuc: number) {
        const params = new HttpParams()
            .set('tipinv', tipinv ? tipinv : '')
            .set('codsuc', codsuc ? codsuc : '')
        return this.api.delete(`${urlErp}/articulo-exonerado/${codart}`, params)
    }
}