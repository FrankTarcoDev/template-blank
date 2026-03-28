import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { urlErp } from '@shared/utils/general/url';
import { ApiService } from '@shared/data-access/api.service';
import { TipoCambioListResponse, TipoCambioResponse } from '@tipo-cambio/models/tipo-cambio-response.model';
import { ApiDashboardService } from '@shared/data-access/api-dashboard.service';

const baseUrl = `${urlErp}/tcambio`

@Injectable({
  providedIn: 'root'
})

export class TipoCambioService {

  private api = inject(ApiService)
  private apiDashboard = inject(ApiDashboardService)

  findAll(fechadesde: string, fechahasta: string, moneda: string, hmoneda: string): Observable<TipoCambioListResponse[]> {
    const params = new HttpParams()
      .set('fechadesde', fechadesde ?? '')
      .set('fechahasta', fechahasta ?? '')
      .set('moneda', moneda ?? '')
      .set('hmoneda', hmoneda ?? '');

    return this.api.get<TipoCambioResponse>(`${baseUrl}/rango`, params).pipe(
      map(res => res.list ?? []),
      throwIfEmptyArray()
    )
  }

  getTipoCambio(fecha: string, isEuros?: boolean) {
    const params = new HttpParams()
      .set('fecha', fecha)
      .set('moneda', isEuros ? 'EUR' : 'USD')
      .set('hmoneda', 'PEN')
    return this.api.get<TipoCambioListResponse>(`${urlErp}/tcambio/v2/hoy`, params)
  }

  getTipoCambioWithoutSpinner(fecha: string, isEuros?: boolean) {
    const params = new HttpParams()
      .set('fecha', fecha)
      .set('moneda', isEuros ? 'EUR' : 'USD')
      .set('hmoneda', 'PEN')
    return this.apiDashboard.get<TipoCambioListResponse>(`${urlErp}/tcambio/v2/hoy`, params)
  }

  save(sender: TipoCambioListResponse): Observable<any> {
    return this.api.post(`${baseUrl}`, sender)
  }

  update(sender: TipoCambioListResponse): Observable<any> {
    return this.api.put(`${baseUrl}`, sender)
  }
}
