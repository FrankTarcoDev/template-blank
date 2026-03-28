import { inject, Injectable } from '@angular/core';
import { urlErp } from '../../../../../shared/utils/general/url';
import { ApiService } from '../../../../../shared/data-access/api.service';

const baseUrl = `${urlErp}/planilla-canjes`

@Injectable({
  providedIn: 'root'
})
export class PlanillaCanjesManagerService {

  private api = inject(ApiService)

  anular(libro: string, periodo: number, mes: number, asiento: number) {
    return this.api.put(`${baseUrl}/anular/${libro}/${periodo}/${mes}/${asiento}`)
  }

  desaprobar(libro: string, periodo: number, mes: number, asiento: number) {
    return this.api.put(`${baseUrl}/desaprobar/${libro}/${periodo}/${mes}/${asiento}`)
  }
}
