import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { AsignaAnalitica } from '../models/asigna-analitica.model';
import { SesionService } from 'core-tsi';

const baseUrl = `${urlErp}/plan-cuentas`

@Injectable({
  providedIn: 'root'
})
export class TipoAnaliticaManagerService {

  private api = inject(ApiService)
  private sesion = inject(SesionService)
  
  private get coduser () {
    return this.sesion.getCodUser()
  }

  analitycsAsiggned(sender:AsignaAnalitica) {
    const send:AsignaAnalitica = {...sender, coduser: this.coduser}
    return this.api.put(`${baseUrl}/asigna-por-analitica`, send)
  }

  resetAnalitycsAssigned(sender:AsignaAnalitica) {
    const send:AsignaAnalitica = {...sender, coduser: this.coduser}
    return this.api.put(`${baseUrl}/reasigna-por-analitica`, send)
  }
}
