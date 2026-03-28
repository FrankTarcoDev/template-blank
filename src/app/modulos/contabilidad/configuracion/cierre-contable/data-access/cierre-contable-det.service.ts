import { inject, Injectable } from '@angular/core';
import { urlErp } from '@shared/utils/general/url';
import { CierreContableDetalle } from '../models/cierre-contable-detalle.model';
import { ApiService } from '@shared/data-access/api.service';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/contabilidad/configuracion/cierre-contable-det`

@Injectable({
  providedIn: 'root'
})
export class CierreContableDetService {

  private api = inject(ApiService)

  findAll(orden:number, cuenta: string) {
    return this.api.get<CierreContableDetalle[]>(`${baseUrl}/obtener/${orden}/${cuenta}`, null, API_MESSAGE.FIND_ALL_CIERRE_CONTABLE_DETALLE);
  }

  save(data: CierreContableDetalle) {
    return this.api.post(`${baseUrl}`, data, null, API_MESSAGE.SAVE_CIERRE_CONTABLE_DETALLE)
  }

  delete(orden:number, cuenta: string) {
    return this.api.delete(`${baseUrl}/eliminar/${orden}/${cuenta}`, null, API_MESSAGE.DELETE_CIERRE_CONTABLE_DETALLE)
  }

  deleteAll(orden:number) {
    return this.api.delete(`${baseUrl}/eliminar-masivo/${orden}`, null, API_MESSAGE.DELETE_CIERRE_CONTABLE_DETALLE_MASIVO)
  }
}
