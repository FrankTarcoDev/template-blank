import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { CuentaAlternativa } from '../models/plan-cuentas-detalle';

const baseUrl = `${urlErp}/plan-cuentas`

@Injectable({
  providedIn: 'root'
})

export class PlanCuentasDetalleService {

  private api = inject(ApiService)

  deleteClase(cuenta: string, clase: number) {
    return this.api.delete(`${baseUrl}/${cuenta}/clases/${clase}`)
  }
  
  findAllCuentasAlternativas(cuenta:string) {
    return this.api.get<CuentaAlternativa[]>(`${baseUrl}/${cuenta}/clases-alternativas`)
  }

  deleteCuentaAlternativa(cuenta: string, clase: number, codigo: number) {
    return this.api.delete(`${baseUrl}/${cuenta}/clases-alternativas/${clase}/${codigo}`)
  }
}
