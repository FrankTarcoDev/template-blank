import { inject, Injectable } from '@angular/core';
import { urlErp } from '../../../../shared/utils/general/url';
import { HttpParams } from '@angular/common/http';
import { CajaChicaHistorialResponse } from '../models/caja-chica-historial-response';
import { CajaChicaAprobacionRequest } from '../models/caja-chica-aprobacion-request';
import { CajaChicaRequest, DetalleCajaChica } from '../models/caja-chica-request';
import { CajaChicaSaldo } from '../models/caja-chica-saldo';
import { ApiService } from '@shared/data-access/api.service';
import { CajaChicaVinculaCompraRequest } from '../models/caja-chica-vincula-compra-request';
import { API_MESSAGE } from './api-message';
import { HELP_IS_RENDICION } from '../helper/help-is-rendicion';

const baseUrl = `${urlErp}/caja-chica-contable`
const baseCompr010 = `${urlErp}/compr010`
@Injectable({
  providedIn: 'root'
})
export class CajaChicaManagerService {

  private api = inject(ApiService)

  getSaldo(tipo: number, docume: number) {
    const params = new HttpParams()
      .set('tipo', tipo ?? '')
      .set('docume', docume ?? '')
    return this.api.get<CajaChicaSaldo>(`${baseUrl}/compr040-saldo`, params, API_MESSAGE.GET_SALDO)
  }

  calculate(sender: CajaChicaRequest) {
    return this.api.put<any>(`${baseUrl}/contabilizar/calcular`, sender, null, API_MESSAGE.CALCULATE_CAJA_CHICA);
  }

  contabilizar(sender: CajaChicaRequest) {
    return this.api.put<any>(`${baseUrl}/contabilizar`, sender, null, API_MESSAGE.CONTABILIZAR_CAJA_CHICA);
  }

  contabilizarDetalle(data: DetalleCajaChica) {
    return this.api.put(`${baseCompr010}/contabilizar`, data, null, API_MESSAGE.CONTABILIZAR_DETALLE_CAJA_CHICA)
  }

  descontabilizar(tipo: number, docume: number) {
    return this.api.put(`${baseUrl}/descontabilizar/${tipo}/${docume}`, null, null, API_MESSAGE.DESCONTABILIZAR_CAJA_CHICA)
  }

  anular(tipo: number, docume: number) {
    const rendicionUsecase = HELP_IS_RENDICION(tipo)
    const complete = rendicionUsecase ? 'anular-rendicion' : 'anular'
    const message = rendicionUsecase ? API_MESSAGE.ANULAR_RENDICION : API_MESSAGE.ANULAR_CAJA_CHICA
    return this.api.put(`${baseUrl}/${complete}/${tipo}/${docume}`, null, null, message)
  }

  aprobarDesaprobar(sender: CajaChicaAprobacionRequest) {
    return this.api.put(`${baseUrl}/aprobar-desaprobar`, sender, null, API_MESSAGE.APROBAR_CAJA_CHICA)
  }

  findAllHistorial(tipo: number, docume: number) {
    const params = new HttpParams()
      .set('tipo', tipo ?? '')
      .set('docume', docume ?? '')
    return this.api.get<CajaChicaHistorialResponse[]>(`${baseUrl}/documentos-aprobacion`, params, API_MESSAGE.FIND_ALL_HISTORIAL_APROBACION)
  }

  vinculaCompras(sender:CajaChicaVinculaCompraRequest){
    return this.api.post(`${baseUrl}/vincular-compra`, sender, null, API_MESSAGE.VINCULAR_COMPRAS)
  }

  desvincularCompras(sender:CajaChicaVinculaCompraRequest){
    return this.api.post(`${baseUrl}/desvincular-compra`, sender, null, API_MESSAGE.DESVINCULAR_COMPRAS)
  }
}
