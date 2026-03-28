import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '@shared/data-access/api.service';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { urlErp } from '@shared/utils/general/url';

@Injectable({
    providedIn: 'root'
})

export class KanbanService {

    private api = inject(ApiService)

    findAll(codkan?: string): Observable<any[]> {
        const params = new HttpParams()
            .set('codkan', codkan ? codkan : '')
        return this.api.get<any[]>(`${urlErp}/kanban/buscar`, params).pipe(throwIfEmptyArray())
    }

    save(sender: any) {
        return this.api.post(`${urlErp}/kanban`, sender)
    }

    update(sender: any) {
        return this.api.put(`${urlErp}/kanban`, sender)
    }

    delete(codkan: string, tipinv: number, codalm: number) {
        const params = new HttpParams()
            .set('codkan', codkan ?? '')
            .set('tipinv', tipinv ?? '')
            .set('codalm', codalm ?? '')
        return this.api.delete(`${urlErp}/kanban/${codkan}`, params)
    }
}