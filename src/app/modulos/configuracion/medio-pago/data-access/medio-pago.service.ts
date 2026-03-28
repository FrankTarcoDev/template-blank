import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { MedioPago } from '../models/medio-pago';

const baseUrl = `${urlErp}/medios-pago`

@Injectable({
  providedIn: 'root'
})
export class MedioPagoService {

  private api = inject(ApiService)

  getMediosPago(activo?: boolean) {
    const params = new HttpParams()
      .set('activo', activo ?? true)
    return this.api.get<MedioPago[]>(`${baseUrl}/buscar`, params )
  }
}
