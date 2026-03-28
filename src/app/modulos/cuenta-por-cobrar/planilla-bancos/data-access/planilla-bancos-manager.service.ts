import { inject, Injectable } from '@angular/core';
import { urlErp } from '../../../../shared/utils/general/url';
import { ApiService } from '../../../../shared/data-access/api.service';
import { apiEndpointPlanillaBancos, PlanillaBancoTipo } from '../utils/constantes';
import { buildPath } from '../utils/funciones';

const baseUrl = `${urlErp}/cuentas-por-cobrar`

@Injectable({
  providedIn: 'root'
})
export class PlanillaBancosManagerService {

  private api = inject(ApiService)

  anular(libro: string, periodo: number, mes: number, asiento: number, usecase:PlanillaBancoTipo) {
    const extra = `anular/${libro}/${periodo}/${mes}/${asiento}`
    return this.api.put(buildPath(usecase, extra))
  }

  desaprobar(libro: string, periodo: number, mes: number, asiento: number, usecase:PlanillaBancoTipo) {
    const extra = `desaprobar/${libro}/${periodo}/${mes}/${asiento}`
    return this.api.put(buildPath(usecase, extra))
  }
  updateFechaRecepcion(sender:any) {
    return this.api.put(`${baseUrl}/planilla-envio-banco/fecha-recepcion`, sender)
  }
}
