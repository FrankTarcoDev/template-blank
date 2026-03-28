import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { urlErp } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';
import { ApiService } from '@shared/data-access/api.service';

const urlLogisticaSoporte = `${urlErp}/logistica-soporte`

@Injectable({
  providedIn: 'root'
})

export class ProcesosManagerService {

  readonly api = inject(ApiService)

  calculationCostoPromedio(periodo: number, mes: number, tipinv: number) {
    const params = new HttpParams()
      .set('periodo', periodo)
      .set('mes', mes)
      .set('tipinv', tipinv)
    return this.api.put(`${urlLogisticaSoporte}/calculo-costo-promedio-completo`, null, params, API_MESSAGE.CALCULATION_COSTO_PROMEDIO)
  }

  updateCostoVentas(periodo: number, mes: number) {
    return this.api.put(`${urlErp}/dashboard/sp-actualiza-cventas-hijas-costo/${periodo}/${mes}`, null, null, API_MESSAGE.UPDATE_COSTO_VENTAS)
  }

  findAllCostoKardex(periodo: number, mes: number, tipinv: number) {
    const params = new HttpParams()
      .set('periodo', periodo)
      .set('mes', mes)
      .set('tipinv', tipinv)
    return this.api.get(`${urlErp}/kardex/buscar-cantidad-cero`, params, API_MESSAGE.SEARCH_COSTO_KARDEX)
  }

  adjusmentCostoKardex(periodo: number, mes: number, tipinv: number) {
    const params = new HttpParams()
      .set('periodo', periodo)
      .set('mes', mes)
      .set('tipinv', tipinv)
    return this.api.put(`${urlErp}/kardex/ajustar-cantidad-cero`, null, params, API_MESSAGE.ADJUSMENT_COSTO_KARDEX)
  }

  calculationCostoReposicion(sender: any) {
    return this.api.put(`${urlLogisticaSoporte}/actualiza-costo-reposicion`, sender, null, API_MESSAGE.CALCULATION_COSTO_REPOSICION)
  }

  reprocessSaldoEtiquetas(periodo: number) {
    const params = new HttpParams()
      .set('periodo', periodo)
    return this.api.put(`${urlLogisticaSoporte}/reprocesa-saldo-etiquetas`, null, params, API_MESSAGE.REPROCESS_SALDO_ETIQUETAS)
  }
}
