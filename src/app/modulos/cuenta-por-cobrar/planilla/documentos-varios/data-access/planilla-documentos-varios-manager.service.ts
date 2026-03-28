import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../../../shared/data-access/api.service';
import { urlErp } from '../../../../../shared/utils/general/url';

const baseUrl = `${urlErp}/cuentas-por-cobrar/planilla-documentos-varios`

@Injectable({
  providedIn: 'root'
})
export class PlanillaDocumentosVariosManagerService {

  private api = inject(ApiService)

  anular(libro: string, periodo: number, mes: number, asiento: number) {
    return this.api.put(`${baseUrl}/anular/${libro}/${periodo}/${mes}/${asiento}`)
  }

  desaprobar(libro: string, periodo: number, mes: number, asiento: number) {
    return this.api.put(`${baseUrl}/desaprobar/${libro}/${periodo}/${mes}/${asiento}`)
  }
}
