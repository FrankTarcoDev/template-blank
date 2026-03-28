import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';
import { ProvisionObligacionesRequest } from '../models/provision-obligaciones.request';

const baseUrl = `${urlErp}/cuentas-por-pagar/planilla-provision-obligaciones`

@Injectable({
  providedIn: 'root'
})
export class ProvisionObligacionesManagerService {

  private api = inject(ApiService)

  anular(libro:string, periodo:number, mes:number, secuencia:number, motivo:string) {
    const params = new HttpParams()
    .set('comentario', motivo ?? '')
    return this.api.put(`${baseUrl}/anular/${libro}/${periodo}/${mes}/${secuencia}`, null, params, API_MESSAGE.ANULAR_PROVISION_OBLIGACIONES)
  }

  contabilizar(sender: ProvisionObligacionesRequest) {
    return this.api.put(`${baseUrl}/aprobar`, sender, null, API_MESSAGE.CONTABILIZAR_PROVISION_OBLIGACIONES)
  }

  desaprobar(libro:string, periodo:number, mes:number, asiento:number){
    return this.api.put(`${baseUrl}/desaprobar/${libro}/${periodo}/${mes}/${asiento}`, null, null, API_MESSAGE.DESAPROBAR_PROVISION_OBLIGACIONES)
  }
}
