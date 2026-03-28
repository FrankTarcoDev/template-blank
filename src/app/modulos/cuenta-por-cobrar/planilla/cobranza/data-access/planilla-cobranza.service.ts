import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../../../shared/data-access/api.service';
import { urlErp } from '../../../../../shared/utils/general/url';
import { ConsultaContabilidad } from '../../../../contabilidad/shared/models/consulta-contabilidad';
import { PlanillaCxcResponse } from '../../../planilla-shared/models/planilla-cxc.response';
import { HttpParams } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { generatePlanilla } from 'shared-tsi';
import { API_MESSAGE } from './api-message';
import { PlanillaCobranzaRequest } from '../models/planilla-cobranza.request';

const baseUrl = `${urlErp}/planilla-liquidacion`

@Injectable({
  providedIn: 'root'
})
export class PlanillaCobranzaService {

  private api = inject(ApiService)

  findAll(sender:ConsultaContabilidad){
    const {libro, periodo, mes, situac, fdesde, fhasta, asiento} = sender
    const params = new HttpParams()
    .set('situac', situac ?? '')
    .set('fdesde', fdesde ?? '')
    .set('fhasta', fhasta ?? '')
    .set('asiento', asiento ?? '')
    return this.api.get<PlanillaCxcResponse[]>(`${baseUrl}/buscar/${libro}/${periodo}/${mes}`, params, API_MESSAGE.FIND_PLANILLA_COBRANZA).pipe(
      map((result:PlanillaCxcResponse[]) => result.map(item => ({...item, planilla:generatePlanilla({libro:item.libro, periodo:item.periodo, mes:item.mes, asiento:item.secuencia})})))
    )
  }
  getByPlanilla(libro: string, periodo: number, mes: number, asiento: number): Observable<PlanillaCobranzaRequest> {
        return this.api.get<PlanillaCobranzaRequest>(`${baseUrl}/${libro}/${periodo}/${mes}/${asiento}`,null, API_MESSAGE.GET_PLANILLA_COBRANZA)
  }
  calcular(sender: PlanillaCobranzaRequest) {
      return this.api.put(`${baseUrl}/calcular`, sender,  null, API_MESSAGE.CALCULATE_PLANILLA_COBRANZA)
  }
  save(sender: PlanillaCobranzaRequest) {
        return this.api.post(`${baseUrl}`, sender, null, API_MESSAGE.SAVE_PLANILLA_COBRANZA)
    }

  update(sender: PlanillaCobranzaRequest) {
      return this.api.put(`${baseUrl}`, sender, null, API_MESSAGE.UPDATE_PLANILLA_COBRANZA)
  }
  contabilizar(sender: PlanillaCobranzaRequest) {
        return this.api.put(`${baseUrl}/aprobar`, sender, null, API_MESSAGE.ACCOUNT_PLANILLA_COBRANZA)
  }
}
