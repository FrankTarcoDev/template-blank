import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiService } from '@shared/data-access/api.service';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { urlErp } from '@shared/utils/general/url';
import { AnticipoResponse } from '@shared/models/comercial-logistica/anticipo-response.model';
import { ArticuloResponse, TreferenceResponse } from '../models/articulo-response.model';
import { Articulo } from '../models/articulo.model';
import { ArticuloConsultResponse } from '../models/articulo-consult-response.model';
import { ArticuloRecursosResponse } from '../models/articulo-recursos-response.model';
import { InventarioSesion } from 'core-tsi';


const baseUrl = `${urlErp}/articulo`

@Injectable({
    providedIn: 'root'
})

export class ArticuloService {

    private api = inject(ApiService)

    findArticulo(tipinv?: number, codart?: string, descri?: string, soloActivos?: boolean): Observable<ArticuloResponse[]> {
        let params = new HttpParams()
            .set('tipinv', tipinv ? tipinv : '')
            .set('codart', codart ? '%' + codart + '%' : '%%')
            .set('descri', descri ? '%' + descri + '%' : '%%')
            .set('limit', 100)
            .set('offset', '0')

        if (soloActivos) {
            params = params.set('soloActivos', 'true')
        }
        return this.api.get<ArticuloResponse[]>(`${baseUrl}/buscar`, params)
            .pipe(throwIfEmptyArray())
    }

    findArticuloByCodigo(tipinv: number, codart: string): Observable<Articulo> {
        return this.api.get<Articulo>(`${baseUrl}/${tipinv}/${codart}`).pipe(
            map((response) => ({ ...response, clases: response.clases.map(item => ({ ...item, situac: item.codigo == 'ND' ? 'J' : 'A' })) }))
        )
    }

    findArticuloByCodigoV2(tipinv: number, codart: string): Observable<ArticuloConsultResponse> {
        return this.api.get<ArticuloConsultResponse>(`${baseUrl}/${tipinv}/${codart}`).pipe(
            map((response) => ({ ...response, clases: response.clases.map(item => ({ ...item, situac: item.codigo == 'ND' ? 'J' : 'A' })) }))
        )
    }

    findArticuloByCodigoForItem(tipinv: number, codart: string, codalm: number, codmon: string, femisi: string, tipcam: number, incigv: boolean, codtit: number, codpro?: string): Observable<any> {
        let params = new HttpParams()
            .set('codart', codart)
            .set('codtit', codtit ?? 1)
            .set('codalm', codalm ? codalm : 1)
            .set('codmon', codmon ? codmon : '')
            .set('femisi', femisi ? femisi : '')
            .set('tipcamcab', tipcam ? tipcam : 0)
            .set('incigvcab', incigv ? incigv : '')
        if (codpro) {
            params = params.set('codpro', codpro)
        }
        return this.api.get<any>(`${baseUrl}/v2/operaciones/${tipinv}`, params)
    }

    findRecursosArticulo(): Observable<ArticuloRecursosResponse> {
        return this.api.get<ArticuloRecursosResponse>(`${urlErp}/general/articulo/recursos`)
    }

    findTreference(tipinv: number, soloactivos: boolean): Observable<TreferenceResponse[]> {
        let params = new HttpParams()
            .set('tipinv', tipinv ?? '')
            .set('soloactivos', soloactivos ?? '')
        return this.api.get<TreferenceResponse[]>(`${urlErp}/treference/buscar`, params)
    }

    save(sender: Articulo) {
        return this.api.post<Articulo>(`${baseUrl}`, sender)
    }

    update(sender: Articulo) {
        return this.api.put<Articulo>(`${baseUrl}`, sender)
    }

    delete(tipinv: number, codart: string) {
        return this.api.delete(`${baseUrl}/${tipinv}/${codart}`)
    }

    clone(sender: any) {
        return this.api.put(`${baseUrl}/clonar`, sender)
    }

    findInventario(tipinv: number): Observable<any> {
        return this.api.get<InventarioSesion>(`${urlErp}/tinventario/${tipinv}`)
    }

    findAnticiposByMoneda(moneda: string): Observable<AnticipoResponse> {
        let params = new HttpParams()
            .set('moneda', moneda ?? 'PEN')
        return this.api.get<AnticipoResponse>(`${baseUrl}/emision-anticipo`, params)
    }

    findClassByInventary(tipinv: number): Observable<any> {
        return this.api.get(`${urlErp}/clases-genericas/articulo/${tipinv}/clases`)
            .pipe(throwIfEmptyArray())
    }

    findCodeByClass(tipinv: number, clase: number): Observable<any> {
        return this.api.get(`${urlErp}/clases-genericas/articulo/${tipinv}/clases/${clase}/codigos`)
            .pipe(throwIfEmptyArray())
    }
}