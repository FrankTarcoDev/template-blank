import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiService } from '@shared/data-access/api.service';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { urlErp, urlReport } from '@shared/utils/general/url';
import { FormDataModel } from '@comercial/shared/models/form-data.model';

@Injectable({
    providedIn: 'root'
})

export class ArticuloExoneradoIscManagerService {

    private api = inject(ApiService)

    findArticuloMasivo(tipinv: number, descri: string): Observable<any[]> {
        const params = new HttpParams()
            .set('tipinv', tipinv ? tipinv : '')
            .set('descri', descri ? '%' + descri + '%' : '%%')
            .set('limit', 100)
            .set('offset', '0')
        return this.api.get(`${urlErp}/articulo/buscar/lista-isc`, params).pipe(throwIfEmptyArray())
    }

    findArticuloMaestos(tipinv: number, clase: number, codpro: string): Observable<any[]> {
        const params = new HttpParams()
            .set('tipinv', tipinv ? tipinv : '')
            .set('clase', clase ? clase : '')
            .set('codpro', codpro ? codpro : '')
        return this.api.get(`${urlErp}/articulo/buscar_to_import_in_lprice_v2`, params).pipe(map((res: any) => res.list), throwIfEmptyArray())
    }

    importArticulosIsc(sender: FormDataModel): Observable<Blob> {
        let formData: FormData = new FormData()
        formData.append('file', sender.file)
        formData.append('ruc', sender.ruc)
        formData.append('razonc', sender.razonc)
        formData.append('nombrearchivo', sender.nombrearchivo)
        return this.api.put(`${urlReport}/articulo-isc/importa-larticulosisc`, formData)
    }
}