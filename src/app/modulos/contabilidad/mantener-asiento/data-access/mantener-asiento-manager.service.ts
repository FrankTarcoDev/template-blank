import { inject, Injectable } from '@angular/core';
import { urlErp } from '@shared/utils/general/url';
import { HttpParams } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { ApiService } from '@shared/data-access/api.service';
import { MantenerAsientoRequest } from '@mantener-asiento/models/mantener-asiento-request';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/asiento-contable`
const baseCheque = `${urlErp}/tbancos-cheque`

@Injectable({
  providedIn: 'root'
})
export class MantenerAsientoManagerService {

  private api = inject(ApiService)

  calculate(sender:MantenerAsientoRequest){
    return this.api.put(`${baseUrl}/contabilizar/calcular`, sender, null, API_MESSAGE.CALCULATE_MANTENER_ASIENTO)
  }

  contabilizar(sender:MantenerAsientoRequest){
    return this.api.put(`${baseUrl}/contabilizar`, sender, null, API_MESSAGE.CONTABILIZAR_MANTENER_ASIENTO)
  }

  descontabilizar(libro:string, periodo:number, mes:number, asiento:number):Observable<any>{
    return this.api.put(`${baseUrl}/descontabilizar-mantener-asiento/${libro}/${periodo}/${mes}/${asiento}`, null, null, API_MESSAGE.DESCONTABILIZAR_MANTENER_ASIENTO).pipe(
      map((res:any) => {
        if(res.status != 1) {
          throw { error: res.message || 'Error desconocido', status:res.status };
        }
        return res
      })
    )
  }

  anular(libro:string, periodo:number, mes:number, asiento:number):Observable<any>{
    return this.api.put(`${baseUrl}/anular/asiento/${libro}/${periodo}/${mes}/${asiento}`, null, null, API_MESSAGE.ANULAR_MANTENER_ASIENTO)
  }

  desvincularCheque(libro:string, periodo:number, mes:number, asiento:number):Observable<any>{
    const params = new HttpParams()
    .set('libro', libro ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('secuencia', asiento ?? '')
    return this.api.post(`${baseCheque}/desvincular/${libro}/${periodo}/${mes}/${asiento}`, null, params, API_MESSAGE.DESVINCULAR_CHEQUE)
  }

}
