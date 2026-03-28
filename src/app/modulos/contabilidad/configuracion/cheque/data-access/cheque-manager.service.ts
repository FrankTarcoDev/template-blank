import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { ChequeDetail } from '../models/cheque.model';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/tbancos-cheque`

@Injectable({
  providedIn: 'root'
})
export class ChequeManagerService {

  private api = inject(ApiService)

  anularDetalle(sender: ChequeDetail) {
    return this.api.put(`${baseUrl}/detalle/anular`, sender, null, API_MESSAGE.ANULAR_DETALLE_CHEQUE)
  }

  activarDetalle(sender: ChequeDetail) {
    return this.api.put(`${baseUrl}/detalle/activar`, sender, null, API_MESSAGE.ACTIVAR_DETALLE_CHEQUE)
  }
}
