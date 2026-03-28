import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { urlErp } from '../../../../shared/utils/general/url';
import { ApiService } from '@shared/data-access/api.service';
import { Transportista } from '@transportista/models/transportista.model';
import { ArticuloResponse } from '@archivos/articulo/mantenimiento/models/articulo-response.model';

const baseUrl = `${urlErp}/transportista`

@Injectable({
    providedIn: 'root'
})

export class TransportistaService {

    private api = inject(ApiService)

    findTransportista(descri?: string, limit?: number, offset?: number): Observable<ArticuloResponse[]> {
        let params = new HttpParams()
            .set('descri', descri ? descri : '')
            .set('limit', limit ? limit : 100)
            .set('offset', offset ? offset : 0)
        return this.api.get<ArticuloResponse[]>(`${baseUrl}/buscar`, params)
    }

    findTransportistaByCodigo(codtra: number): Observable<Transportista> {
        return this.api.get<Transportista>(`${baseUrl}/${codtra}`)
    }

    save(sender: Transportista) {
        return this.api.post<Transportista>(`${baseUrl}`, sender)
    }

    update(sender: Transportista) {
        return this.api.put<Transportista>(`${baseUrl}`, sender)
    }

    delete(codtra: number) {
        return this.api.delete(`${baseUrl}/${codtra}`)
    }
}