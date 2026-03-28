import { inject, Injectable } from '@angular/core';
import { ConsultaContabilidad } from '@contabilidad/shared/models/consulta-contabilidad';
import { ApiService } from '@shared/data-access/api.service';
import { ProvisionObligacionesResponse } from '../models/provision-obligaciones.response';
import { urlErp } from '@shared/utils/general/url';
import { HttpParams } from '@angular/common/http';
import { API_MESSAGE } from './api-message';
import { ProvisionObligacionesRequest } from '../models/provision-obligaciones.request';

const baseUrl = `${urlErp}/cuentas-por-pagar/planilla-provision-obligaciones`

@Injectable({
  providedIn: 'root'
})
export class ProvisionObligacionesService {

  private api = inject(ApiService)

  findAll(sender:ConsultaContabilidad) {
    const params = new HttpParams()
    .set('situac', sender.situac ?? '')
    return this.api.get<ProvisionObligacionesResponse[]>(`${baseUrl}/buscar/${sender.libro}/${sender.periodo}/${sender.mes}`, params, API_MESSAGE.FIND_ALL_PROVISION_OBLIGACIONES)
  }

  findByPlanilla(libro: string, periodo: number, mes: number, asiento: number) {
    return this.api.get<ProvisionObligacionesRequest>(`${baseUrl}/${libro}/${periodo}/${mes}/${asiento}`, null, API_MESSAGE.FIND_PROVISION_OBLIGACIONES)
  }

  save(sender:ProvisionObligacionesRequest) {
    return this.api.post<ProvisionObligacionesRequest>(`${baseUrl}`, sender, null, API_MESSAGE.SAVE_PROVISION_OBLIGACIONES)
  }

  update(sender:ProvisionObligacionesRequest) {
    return this.api.put(`${baseUrl}`, sender, null, API_MESSAGE.UPDATE_PROVISION_OBLIGACIONES)
  }

}
