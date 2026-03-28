import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../../../shared/data-access/api.service';
import { ConsultaContabilidad } from '../../../../contabilidad/shared/models/consulta-contabilidad';
import { HttpParams } from '@angular/common/http';
import { PlanillaCxcResponse } from '../../../planilla-shared/models/planilla-cxc.response';
import { urlErp } from '../../../../../shared/utils/general/url';
import { map, Observable } from 'rxjs';
import { generatePlanilla } from 'shared-tsi';
import { PlanillaCanjesRequest } from '../models/planilla-canjes.request';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/planilla-canjes`

@Injectable({
  providedIn: 'root'
})
export class PlanillaCanjesService {

  private api = inject(ApiService)

  findAll(sender:ConsultaContabilidad){
    const {libro, periodo, mes, situac} = sender
    const params = new HttpParams().set('situac', situac ?? '')
    return this.api.get<PlanillaCxcResponse[]>(`${baseUrl}/buscar/${libro}/${periodo}/${mes}`, params, API_MESSAGE.FIND_PLANILLA_CANJES).pipe(
      map((result:PlanillaCxcResponse[]) => result.map(item => ({...item, planilla:generatePlanilla({libro:item.libro, periodo:item.periodo, mes:item.mes, asiento:item.secuencia})})))
    )
  }

  getByPlanilla(libro: string, periodo: number, mes: number, asiento: number): Observable<PlanillaCanjesRequest> {
        return this.api.get<PlanillaCanjesRequest>(`${baseUrl}/${libro}/${periodo}/${mes}/${asiento}`,null, API_MESSAGE.GET_PLANILLA_CANJES)
  }

  calcular(sender: PlanillaCanjesRequest) {
      return this.api.put(`${baseUrl}/calcular`, sender,  null, API_MESSAGE.CALCULATE_PLANILLA_CANJES)
  }

  save(sender: PlanillaCanjesRequest) {
        return this.api.post(`${baseUrl}`, sender, null, API_MESSAGE.SAVE_PLANILLA_CANJES)
  }

  update(sender: PlanillaCanjesRequest) {
      return this.api.put(`${baseUrl}`, sender, null, API_MESSAGE.UPDATE_PLANILLA_CANJES)
  }

  contabilizar(sender: PlanillaCanjesRequest) {
        return this.api.put(`${baseUrl}/aprobar`, sender, null, API_MESSAGE.ACCOUNT_PLANILLA_CANJES)
  }
}
