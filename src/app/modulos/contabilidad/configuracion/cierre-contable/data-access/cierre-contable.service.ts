import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { CierreContable } from '../models/cierre-contable.model';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/contabilidad/configuracion/cierre-contable-cab`

@Injectable({
  providedIn: 'root'
})
export class CierreContableService {

  private api = inject(ApiService)

  findAll() {
    return this.api.get<CierreContable[]>(`${baseUrl}/buscar`, null, API_MESSAGE.FIND_ALL_CIERRE_CONTABLE);
  }

  save(sender:CierreContable){
    return this.api.post(baseUrl, sender, null, API_MESSAGE.SAVE_CIERRE_CONTABLE)
  }

  update(sender:CierreContable){
    return this.api.put(baseUrl, sender, null, API_MESSAGE.UPDATE_CIERRE_CONTABLE)
  }

  delete(codban:number){
    return this.api.delete(`${baseUrl}/${codban}`, null, API_MESSAGE.DELETE_CIERRE_CONTABLE)
  }
}
