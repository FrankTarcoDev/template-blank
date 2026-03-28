import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { urlErp } from '../../../../../shared/utils/general/url';
import { CpeAnticiposClienteFiltro } from '../models/cpe-anticipos-cliente-filtro.model';
import { CpeAnticiposClienteResponse } from '../models/cpe-anticipos-cliente-response.model';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { ApiService } from '../../../../../shared/data-access/api.service';

@Injectable({
    providedIn: 'root'
})

export class CpeAnticiposClienteService {

    private api = inject(ApiService)

    findAnticiposClientes(sender: CpeAnticiposClienteFiltro): Observable<CpeAnticiposClienteResponse[]> {
        const params = new HttpParams()
            .set('situac', sender.situac)
            .set('fdesde', sender.fdesde)
            .set('fhasta', sender.fhasta)
            .set('codcli', sender.codcli)
            .set('detapl', sender.detapl)
        return this.api.get<CpeAnticiposClienteResponse[]>(`${urlErp}/consultas/anticipos`, params)
            .pipe(throwIfEmptyArray())
    }
}
