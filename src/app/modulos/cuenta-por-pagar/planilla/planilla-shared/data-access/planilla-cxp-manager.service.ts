import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../../../shared/data-access/api.service';
import { HttpParams } from '@angular/common/http';
import { keyCxp, mapPathCxp } from '../utils/constantes';
import { urlErp } from '../../../../../shared/utils/general/url';
import { AprobacionRequest } from '../../../../../shared/models/aprobacion/aprobacion.request';
import { ConsultaCxp } from '../models/consulta-cxp';

const baseUrl = `${urlErp}/cuentas-por-pagar`

@Injectable({
  providedIn: 'root'
})

export class PlanillaCxpManagerService {

  private api = inject(ApiService)

  anular(libro: string, periodo: number, mes: number, secuencia: number, motivo: string, tipo: keyCxp) {
    const path = tipo == keyCxp.PLANILLA_PAGO ? baseUrl : `${baseUrl}/${mapPathCxp[tipo]}`
    const params = new HttpParams()
      .set('comentario', motivo ?? '')
    return this.api.put(`${path}/anular/${libro}/${periodo}/${mes}/${secuencia}`, null, params)
  }

  aprobar(sender: AprobacionRequest) {
    return this.api.post(`${urlErp}/planilla-aprobacion`, sender)
  }

  descontabilizar({ libro, periodo, mes, secuencia }: ConsultaCxp, tipo: keyCxp) {
    const path = `${baseUrl}/${mapPathCxp[tipo]}`
    return this.api.put(`${path}/desaprobar/${libro}/${periodo}/${mes}/${secuencia}`, null)
  }
}
