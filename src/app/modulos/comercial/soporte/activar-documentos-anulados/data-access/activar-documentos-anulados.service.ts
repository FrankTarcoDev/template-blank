import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ActivarDocumentosAnuladosResponse } from '../models/activar-documentos-anulados-response.model';
import { urlErp } from '../../../../../shared/utils/general/url';
import { ApiService } from '../../../../../shared/data-access/api.service';

const urlActivar = `${urlErp}/documento-generico`

@Injectable({
    providedIn: 'root'
})

export class ActivarDocumentosAnuladosService {

    private api = inject(ApiService)

    findByNumInt(numint: number, all: any): Observable<any> {
        const params = new HttpParams()
            .set('all', all ?? '')
        return this.api.get<ActivarDocumentosAnuladosResponse[]>(`${urlActivar}/${numint}`, params)
    }

    activeGuiaRemision(numint: number): Observable<any> {
        return this.api.put(`${urlActivar}/activar-guia-remision/${numint}`)
    }

    activeComprobante(numint: number): Observable<any> {
        return this.api.put(`${urlActivar}/activar-comprobante/${numint}`)
    }
}