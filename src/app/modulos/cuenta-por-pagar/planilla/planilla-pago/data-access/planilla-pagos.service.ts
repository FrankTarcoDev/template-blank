import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { UserApprove } from '../models/user-approve.model';
import { PlanillaRequest } from '@cuentas-pagar/planilla/planilla-shared/models/cuenta-cobrar-pagar.request';
import { API_MESSAGE } from './api-message';
import { Observable } from 'rxjs';

const baseUrl = `${urlErp}/cuentas-por-pagar/planilla-pagos`

@Injectable({
  providedIn: 'root'
})
export class PlanillaPagosService {

  private api = inject(ApiService)

  getUserApprove() {
    return this.api.get<UserApprove[]>(`${baseUrl}/usuarios-aprobacion`);
  }

  obtener(libro: string, periodo: number, mes: number, secuencia: number): Observable<any> {
    return this.api.get<any>(`${baseUrl}/${libro}/${periodo}/${mes}/${secuencia}`, null, API_MESSAGE.FIND_PLANILLA_PAGOS)
  }

  calcularValidar(sender: PlanillaRequest) {
    return this.api.put(`${baseUrl}/validar-totales`, sender, null, API_MESSAGE.CALCULATE_PLANILLA_PAGOS)
  }

  calcular(sender: PlanillaRequest) {
    return this.api.put(`${baseUrl}/calcular`, sender, null, API_MESSAGE.CALCULATE_PLANILLA_PAGOS)
  }

  save(sender: PlanillaRequest) {
    return this.api.post(`${baseUrl}`, sender, null, API_MESSAGE.SAVE_PLANILLA_PAGOS)
  }

  update(sender: PlanillaRequest) {
    return this.api.put(`${baseUrl}`, sender, null, API_MESSAGE.UPDATE_PLANILLA_PAGOS)
  }

  contabilizar(sender: PlanillaRequest) {
    return this.api.put(`${baseUrl}/aprobar`, sender, null, API_MESSAGE.ACCOUNT_PLANILLA_PAGOS)
  }
}