import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { urlErp } from '../../../../../shared/utils/general/url';
import { ApiService } from '../../../../../shared/data-access/api.service';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { DesbloquearDocumentosResponse } from '../models/desbloquear-documentos-response.model';

const baseUrl = `${urlErp}/documento-cab-bloqueo`

@Injectable({
    providedIn: 'root'
})

export class DesbloquearDocumentosService {

    private api = inject(ApiService)

    findAll(tipdoc: number, fdesde: string, fhasta: string): Observable<DesbloquearDocumentosResponse[]> {
        const params = new HttpParams()
            .set('tipdoc', tipdoc)
            .set('fdesde', fdesde)
            .set('fhasta', fhasta)
        return this.api.get<DesbloquearDocumentosResponse[]>(`${baseUrl}/buscar`, params)
            .pipe(throwIfEmptyArray())
    }

    unlockMasive(numints?: string) {
        const params = new HttpParams()
            .set('numints', numints ?? '')
        return this.api.delete(`${urlErp}/documento-cab-bloqueo/desbloquear`, params)
    }

    unlockIndividual(numint?: number) {
        return this.api.delete(`${urlErp}/documento-cab-bloqueo/eliminar/${numint}`)
    }
}