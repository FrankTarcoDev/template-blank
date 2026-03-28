import { inject, Injectable } from '@angular/core';
import { urlErp } from '../../../../../shared/utils/general/url';
import { ApiService } from '../../../../../shared/data-access/api.service';
import { HttpParams } from '@angular/common/http';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})

export class ComisionesMensualesVendedorManagerService {

    private api = inject(ApiService)

    verifyDocumentos(numints: any) {
        return this.api.put(`${urlErp}/vendedor/verificar-documentos`, numints)
    }

    unverifyDocumentos(numints: any) {
        return this.api.put(`${urlErp}/vendedor/desverificar-documentos`, numints)
    }

    updateVendedor(sender: any) {
        return this.api.put(`${urlErp}/documento-generico/actualiza-vendedor`, sender)
    }

    findPeriodoComision(periodo: number, mes: number): Observable<any[]> {
        const params = new HttpParams()
            .set('periodo', periodo ?? '')
            .set('mes', mes ?? '')
        return this.api.get<any[]>(`${urlErp}/dashboard/periodo-comision/buscar`, params)
            .pipe(throwIfEmptyArray())
    }
}
