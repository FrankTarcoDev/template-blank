import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { urlErp } from '@shared/utils/general/url';

const baseUrl = `${urlErp}/proveedor`

@Injectable({
    providedIn: 'root'
})

export class ProveedorService {

    private http = inject(HttpClient)

    findProveedor(codpro?: string, razonc?: string, dident?: string, soloactivos?: boolean): Observable<any[]> {
        const params = new HttpParams()
            .set('codpro', codpro ? codpro : '')
            .set('razonc', razonc ? '%' + razonc + '%' : '%%')
            .set('dident', dident ? '%' + dident + '%' : '%%')
            .set('soloactivos', soloactivos == null ? '' : soloactivos)
        return this.http.get<any>(`${baseUrl}/buscar`, { params })
    }

    findProveedorByCodigo(codpro?: string, soloActivos?: boolean): Observable<any> {
        let params = new HttpParams()
        if (soloActivos != null) {
            params = params.set('soloActivos', soloActivos)
        }
        return this.http.get<any>(`${baseUrl}/${codpro}`, { params })
    }
}
