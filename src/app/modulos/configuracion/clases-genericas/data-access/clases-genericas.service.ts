import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { ClasesGenericas } from '../models/clases-genericas';
import { ClaseCodigoGenerico } from '@archivos/shared/models/clase-codigo.model';

const baseUrl = `${urlErp}/clases-genericas`

@Injectable({
  providedIn: 'root'
})
export class ClasesGenericasService {

  private api = inject(ApiService)

  findAllForPlanCuentas() {
    return this.api.get<ClasesGenericas[]>(`${baseUrl}/plan-cuentas/clases`)
  }

  findAllCodigosForPlanCuentas(clase:number) {
    return this.api.get<ClaseCodigoGenerico[]>(`${baseUrl}/plan-cuentas/clases/${clase}/codigos`)
  }

}
