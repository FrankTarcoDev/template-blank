import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { urlErp } from '../../../../../shared/utils/general/url';
import { ComisionesMensualesVendedorFiltro } from '../models/comisiones-mensuales-vendedor-filtro.model';
import { ComisionesMensualesVendedorResponse } from '../models/comisiones-mensuales-vendedor-response.model';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { ApiService } from '../../../../../shared/data-access/api.service';

@Injectable({
    providedIn: 'root'
})

export class ComisionesMensualesVendedorService {

    private api = inject(ApiService)

    findAll(sender: ComisionesMensualesVendedorFiltro): Observable<ComisionesMensualesVendedorResponse[]> {
        const params = new HttpParams()
            .set('situac', sender.situac)
            .set('fdesde', sender.fdesde)
            .set('fhasta', sender.fhasta)
            .set('codsuc', sender.codsuc)
            .set('lugemi', sender.lugemi)
            .set('codven', sender.codven)
            .set('tipdoc', sender.tipdoc)
            .set('codmot', sender.codmot)
            .set('destino', - 1)
            .set('estadoSunat', -1)
            .set('codcli', '')
            .set('limit', sender.limit ? sender.limit : 100)
            .set('offset', sender.offset ? sender.offset : 0)
        return this.api.get<ComisionesMensualesVendedorResponse[]>(`${urlErp}/consultas/vendedor-comision-comprobantes`, params)
            .pipe(throwIfEmptyArray())
    }
}
