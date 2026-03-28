import { inject, Injectable } from '@angular/core';
import { ConsultaContabilidad } from '../../../contabilidad/shared/models/consulta-contabilidad';
import { apiEndpointPlanillaBancos, PlanillaBancoTipo, titleMap } from '../utils/constantes';
import { HttpParams } from '@angular/common/http';
import { ApiService } from '../../../../shared/data-access/api.service';
import { urlErp } from '../../../../shared/utils/general/url';
import { generatePlanilla } from 'shared-tsi';
import { map } from 'rxjs';
import { PlanillaCxcResponse } from '../../planilla-shared/models/planilla-cxc.response';
import { PlanillaBancosRequest } from '../models/planilla-bancos.request';
import { API_MESSAGE } from './api-message';
import { buildPath } from '../utils/funciones';

const baseUrl = `${urlErp}/cuentas-por-cobrar`

@Injectable({
  providedIn: 'root'
})
export class PlanillaBancosService {

  private api = inject(ApiService)

  findAll(sender: ConsultaContabilidad, usecase: PlanillaBancoTipo) {
    const { libro, periodo, mes, situac } = sender
    const params = new HttpParams().set('situac', situac ?? '')
    const extra = `buscar/${libro}/${periodo}/${mes}`
    return this.api.get(buildPath(usecase, extra), params).pipe(
      map((result: PlanillaCxcResponse[]) => result.map(item => ({ ...item, 
        planilla: generatePlanilla({ libro: item.libro, periodo: item.periodo, mes: item.mes, asiento: item.secuencia }) })))
    )
  }
  getByPlanilla(libro: string, periodo: number, mes: number, asiento: number,usecase: PlanillaBancoTipo) {
    const extra = `${libro}/${periodo}/${mes}/${asiento}`;
    return this.api.get<PlanillaBancosRequest>(buildPath(usecase, extra), null, `${titleMap[usecase].toUpperCase()} - OBTENER`)
  }
  save(sender: PlanillaBancosRequest, usecase: PlanillaBancoTipo) {
    return this.api.post(buildPath(usecase), sender, null, `${titleMap[usecase].toUpperCase()} - GUARDAR`)
  }
  update(sender: PlanillaBancosRequest, usecase: PlanillaBancoTipo) {
    return this.api.put(buildPath(usecase), sender, null, `${titleMap[usecase].toUpperCase()} - ACTUALIZAR`)
  }
  contabilizar(sender: PlanillaBancosRequest, usecase: PlanillaBancoTipo) {
    return this.api.put(buildPath(usecase, 'aprobar'), sender, null, `${titleMap[usecase].toUpperCase()} - CONTABILIZAR`)
  }
  calculate(sender: PlanillaBancosRequest, usecase: PlanillaBancoTipo) {
    return this.api.put(buildPath(usecase, 'calcular'), sender, null, `${titleMap[usecase].toUpperCase()} - CALCULAR`)
  }
  getCorrelativo(tipdoc: number, numdocref:number){
    return this.api.get<number>(`${urlErp}/planilla-renovaciones/correlativo/${tipdoc}/${numdocref}`, null, API_MESSAGE.CORRELATIVO)
  }
}
