import { inject, Injectable } from '@angular/core';
import { Dcta100 } from '@cuentas-cobrar/planilla-shared/modals/features/md-carga-rapida/models/dcta100.model';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';

@Injectable({
  providedIn: 'root'
})
export class ActualizaNumerosUnicosService {

  private readonly api = inject(ApiService)

  getDocumentByTypeAndNumber(tipdoc: number, docume: string) {
    return this.api.get<Dcta100>(`${urlErp}/dcta-100/${tipdoc}/${docume}`, null, API_MESSAGE.GET_DOCUMENTO);
  }
  updateNumbco(data:Dcta100){
    return this.api.put(`${urlErp}/dcta-100/actualiza-numbco`, data, null, API_MESSAGE.UPDATE_NUMERO_UNICO)
  }
}
