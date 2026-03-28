import { inject, Injectable } from '@angular/core';
import { urlErp } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';
import { ApiService } from '@shared/data-access/api.service';
import { map } from 'rxjs';

@Injectable({
    providedIn: 'root'
})

export class ReportesLogisticaManagerService {

    readonly api = inject(ApiService)

    findDetalleAlmacen(tipinv: number, codalm: number) {
        return this.api.get(`${urlErp}/almacen/${tipinv}/${codalm}`, null, API_MESSAGE.FIND_DETALLE_ALMACEN).pipe(map((res: any) => res.object))
    }
}