import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';
import { Dcta100 } from '@cuentas-cobrar/planilla-shared/modals/features/md-carga-rapida/models/dcta100.model';

@Injectable({
  providedIn: 'root'
})
export class SaldosMigradosCxcService {
  private api = inject(ApiService)
  findAll(){
    return this.api.get<Dcta100[]>(`${urlErp}/dcta-100/migracion/buscar`)
  }
  save(data: Dcta100) {
    return this.api.post(`${urlErp}/dcta-100`, data, null, API_MESSAGE.SAVE)
  }
  update(data:Dcta100){
    return this.api.put(`${urlErp}/dcta-100/migrado`, data, null, API_MESSAGE.UPDATE)
  }
  delete(numint:number){
    return this.api.delete(`${urlErp}/dcta-100/migracion/${numint}`, null, API_MESSAGE.DELETE)
  }
}
