import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { Observable } from 'rxjs';
import { TipoCambioImportSunatResponse } from '@tipo-cambio/models/tipo-cambio-response.model';

const baseUrl = `${urlErp}/tcambio`

@Injectable({
  providedIn: 'root'
})

export class TipoCambioManagerService {

  private api = inject(ApiService)

  importarSunat(fecha: string): Observable<TipoCambioImportSunatResponse> {
    const params = new HttpParams()
      .set('fecha', fecha ? fecha : '')
    return this.api.get<TipoCambioImportSunatResponse>(`${baseUrl}/importar-tcambio-sunat`, params)
  }
}
