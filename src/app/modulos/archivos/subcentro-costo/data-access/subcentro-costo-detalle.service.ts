import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { urlErp } from '../../../../shared/utils/general/url';
import { ApiService } from '@shared/data-access/api.service';
import { UbigeoResponse } from '../models/ubigeo-response.model';
import { ClaseCodigoGenerico } from '@archivos/shared/models/clase-codigo.model';

const baseUrl = `${urlErp}/clases-genericas/interlocutor-comercial`

@Injectable({
    providedIn: 'root'
})

export class SubcentroCostoDetalleService {

    private api = inject(ApiService)

    findAllClases(tipcli: string): Observable<ClaseCodigoGenerico[]> {
        return this.api.get<ClaseCodigoGenerico[]>(`${baseUrl}/${tipcli}/clases`)
    }

    findAllClasesCodigos(tipcli: string, clase: number): Observable<any> {
        return this.api.get(`${baseUrl}/${tipcli}/clases/${clase}/codigos`)
    }

    deleteClase(tipcli: string, codcli: string, codclase: string): Observable<any> {
        let params = new HttpParams()
            .set('tipcli', tipcli)
        return this.api.delete(`${urlErp}/subcentro-costos/${codcli}/clases/${codclase}`, params)
    }

    findAllUbigeos(codigo: number): Observable<ClaseCodigoGenerico[]> {
        return this.api.get<ClaseCodigoGenerico[]>(`${urlErp}/cliente/clases/${codigo}/codigos`)
    }

    findUbigeosDetalle(coddepart: string): Observable<UbigeoResponse> {
        let params = new HttpParams()
            .set('coddepart', coddepart)
        return this.api.get<UbigeoResponse>(`${urlErp}/cliente/clases/ubigeo`, params)
    }
}