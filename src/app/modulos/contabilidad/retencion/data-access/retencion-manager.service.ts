import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';
import { RetencionRequest } from '../models/retencion-request';

const baseUrl = `${urlErp}/retencion`

@Injectable({
  providedIn: 'root'
})
export class RetencionManagerService {

  private api = inject(ApiService)

  contabilizar(numint:number){
    return this.api.put(`${baseUrl}/${numint}/contabilizar`, null, null, API_MESSAGE.ACCOUNT_RETENCION)
  }

  descontabilizar(numint:number) {
    return this.api.put(`${baseUrl}/${numint}/descontabilizar`, null, null, API_MESSAGE.DESACOUNT_RETENCION)
  }

  anular(numint:number) {
    return this.api.put(`${baseUrl}/${numint}/anular`, null, null, API_MESSAGE.ANULAR_RETENCION)
  }

  calculate(data:RetencionRequest) {
    return this.api.put(`${baseUrl}/calcular`, data, null, API_MESSAGE.CALCULATE_RETENCION)
  }

}
