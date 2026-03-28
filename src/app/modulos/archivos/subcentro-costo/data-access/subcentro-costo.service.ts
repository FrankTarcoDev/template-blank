import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { urlErp } from '../../../../shared/utils/general/url';
import { ApiService } from '@shared/data-access/api.service';
import { SubcentroCostoResponse } from '../models/subcentro-costo-response.model';
import { SubcentroCosto } from '../models/subcentro-costo.model';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { Articulo } from '@archivos/articulo/mantenimiento/models/articulo.model';

const baseUrl = `${urlErp}/subcentro-costos`

@Injectable({
    providedIn: 'root'
})

export class SubcentroCostoService {

    private api = inject(ApiService)

    findSubcentro(tipcli?: string, codcli?: string, razonc?: string, soloActivos?: boolean): Observable<SubcentroCostoResponse[]> {
        let params = new HttpParams()
            .set('tipcli', tipcli ? tipcli : '')
            .set('codcli', codcli ? codcli : '')
            .set('razonc', razonc ? '%' + razonc + '%' : '%%')

        if (soloActivos) {
            params = params.set('soloActivos', true)
        }
        return this.api.get<SubcentroCostoResponse[]>(`${baseUrl}/v2/buscar`, params)
            .pipe(throwIfEmptyArray())
    }

    findSubcentroByCodigo(tipcli: string, codcli: string): Observable<SubcentroCosto> {
        return this.api.get<SubcentroCosto>(`${baseUrl}/${tipcli}/${codcli}`)
    }

    save(sender: SubcentroCosto) {
        return this.api.post<Articulo>(`${baseUrl}`, sender)
    }

    update(sender: SubcentroCosto) {
        return this.api.put<Articulo>(`${baseUrl}`, sender)
    }

    delete(tipcli: string, codcli: string) {
        return this.api.delete(`${baseUrl}/${tipcli}/${codcli}`)
    }
}