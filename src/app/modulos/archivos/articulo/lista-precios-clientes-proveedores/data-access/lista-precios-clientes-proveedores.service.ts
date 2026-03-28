import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiService } from '@shared/data-access/api.service';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { urlErp } from '@shared/utils/general/url';
import { ListaPrecios } from '@archivos/articulo/mantenimiento/models/articulo-consult-response.model';
import { ListaPrecio } from '../models/lista-precio.model';

@Injectable({
    providedIn: 'root'
})

export class ListaPreciosClientesProveedoresService {

    private api = inject(ApiService)

    findAll(codtit: number, tipinv: number, codart: string, descri: string, codpro: string): Observable<ListaPrecios[]> {
        const params = new HttpParams()
            .set('codart', codart ? `%${codart}%` : '%%')
            .set('descri', descri ? `%${descri}%` : '%%')
            .set('codpro', codpro ? codpro : '')
            .set('limit', 100)
            .set('offset', 0);

        return this.api.get<ListaPrecios[]>(`${urlErp}/lista-precios/${codtit}/${tipinv}/buscar`, params).pipe(
            throwIfEmptyArray(),
            map(items => items.map(item => ({
                ...item,
                totalneto: (
                    (item.precio ?? 0)
                    * ((100 - (item.desc01 ?? 0)) / 100)
                    * ((100 - (item.desc02 ?? 0)) / 100)
                    * ((100 - (item.desc03 ?? 0)) / 100)
                    * ((100 - (item.desc04 ?? 0)) / 100)
                    + (item.desinc ?? 0)
                )
            })))
        )
    }

    save(sender: ListaPrecio) {
        return this.api.post(`${urlErp}/lista-precios`, sender)
    }

    update(sender: ListaPrecio) {
        return this.api.put(`${urlErp}/lista-precios`, sender)
    }

    delete(codtit: number, tipinv: number, codart: string, codpro: string) {
        const params = new HttpParams()
            .set('codpro', codpro ? codpro : '')
        return this.api.delete(`${urlErp}/lista-precios/${codtit}/${tipinv}/${codart}`, params)
    }
}