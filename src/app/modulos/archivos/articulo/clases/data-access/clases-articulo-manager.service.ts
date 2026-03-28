import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { ClasesArticuloResponse } from '../models/clases-articulo-response';
import { HttpParams } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})

export class ClasesArticuloManagerService {

    private api = inject(ApiService)

    findCodigosByClass(tipinv: number, clase: number, descodigo: string) {
        const params = new HttpParams()
            .set('descodigo', descodigo)
        return this.api.get<ClasesArticuloResponse[]>(`${urlErp}/articulo/v2/${tipinv}/clases/${clase}/codigos`, params)
            .pipe(throwIfEmptyArray())
    }
}