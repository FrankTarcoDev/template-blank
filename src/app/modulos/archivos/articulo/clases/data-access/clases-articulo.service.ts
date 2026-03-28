import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { ClasesArticuloResponse } from '../models/clases-articulo-response';

const baseUrl = `${urlErp}/clases-genericas/articulo`

@Injectable({
    providedIn: 'root'
})

export class ClasesArticuloService {

    private api = inject(ApiService)

    findAll(tipinv: number) {
        return this.api.get<ClasesArticuloResponse[]>(`${baseUrl}/${tipinv}/clases`)
            .pipe(throwIfEmptyArray())
    }

    findAllCodigos(tipinv: number, clase: number) {
        return this.api.get<ClasesArticuloResponse[]>(`${baseUrl}/${tipinv}/clases/${clase}/codigos`)
            .pipe(throwIfEmptyArray())
    }

    save(sender: ClasesArticuloResponse) {
        return this.api.post(`${baseUrl}/clases`, sender)
    }

    update(sender: ClasesArticuloResponse) {
        return this.api.put(`${baseUrl}/clases`, sender)
    }

    delete(tipinv: number, clase: number) {
        return this.api.delete(`${baseUrl}/${tipinv}/clases/${clase}`)
    }

    saveCode(sender: ClasesArticuloResponse) {
        return this.api.post(`${baseUrl}/clases/codigos`, sender)
    }

    updateCode(sender: ClasesArticuloResponse) {
        return this.api.put(`${baseUrl}/clases/codigos`, sender)
    }

    deleteCode(tipinv: number, clase: number, codigo: string) {
        return this.api.delete(`${baseUrl}/${tipinv}/clases/${clase}/codigos/${codigo}`)
    }
}