import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../../../shared/data-access/api.service';
import { ConsultaContabilidad } from '../../../../contabilidad/shared/models/consulta-contabilidad';
import { HttpParams } from '@angular/common/http';
import { PlanillaCxcResponse } from '../../../planilla-shared/models/planilla-cxc.response';
import { generatePlanilla } from 'shared-tsi';
import { urlErp } from '../../../../../shared/utils/general/url';
import { map } from 'rxjs';
import { API_MESSAGE } from './api-message';
import { PlanillaDocVariosRequest } from '../models/planilla-doc-varios.request';

const baseUrl = `${urlErp}/cuentas-por-cobrar/planilla-documentos-varios`

@Injectable({
  providedIn: 'root'
})
export class PlanillaDocumentosVariosService {

  private api = inject(ApiService)

  findAll(sender:ConsultaContabilidad){
    const {libro, periodo, mes, situac} = sender
    const params = new HttpParams().set('situac', situac ?? '')
    return this.api.get<PlanillaCxcResponse[]>(`${baseUrl}/buscar/${libro}/${periodo}/${mes}`, params, API_MESSAGE.FIND_PLANILLA_DOCUMENTOS_VARIOS).pipe(
      map((result:PlanillaCxcResponse[]) => result.map(item => ({...item, planilla:generatePlanilla({libro:item.libro, periodo:item.periodo, mes:item.mes, asiento:item.secuencia})})))
    )
  }
  getByPlanilla(libro: string, periodo: number, mes: number, asiento: number) {
        return this.api.get<PlanillaDocVariosRequest>(`${baseUrl}/${libro}/${periodo}/${mes}/${asiento}`,null, API_MESSAGE.GET_PLANILLA_DOCUMENTOS_VARIOS)
  }
  save(sender: PlanillaDocVariosRequest) {
        return this.api.post(`${baseUrl}`, sender, null, API_MESSAGE.SAVE_PLANILLA_DOCUMENTOS_VARIOS)
  }
  update(sender: PlanillaDocVariosRequest) {
      return this.api.put(`${baseUrl}`, sender, null, API_MESSAGE.UPDATE_PLANILLA_DOCUMENTOS_VARIOS)
  }
  contabilizar(sender: PlanillaDocVariosRequest) {
        return this.api.put(`${baseUrl}/aprobar`, sender, null, API_MESSAGE.ACCOUNT_PLANILLA_DOCUMENTOS_VARIOS)
  }
  deleteDocumento(tipdoc: number, numdoc: number) {
    return this.api.delete(`${urlErp}/dcta105/${tipdoc}/${numdoc}`, null, API_MESSAGE.DELETE_DOCUMENTO_PLANILLA_DOCUMENTOS_VARIOS)
  }
}
