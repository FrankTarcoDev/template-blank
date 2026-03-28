import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../../shared/data-access/api.service';
import { urlErp } from '../../../../shared/utils/general/url';
import { HttpParams } from '@angular/common/http';
import { DocumentoCobranza } from '../models/documento-cobranza';

const baseUrl = `${urlErp}/documento-cobranza`

@Injectable({
  providedIn: 'root'
})
export class DocumentoCobranzaService {

  private api = inject(ApiService)

  findAll(limit?: number, offset?: number) {
    const params = new HttpParams()
      .set('limit', limit ? limit : 60)
      .set('offset', offset ? offset : 0)
    return this.api.get<DocumentoCobranza[]>(`${baseUrl}/consultar`, params)
  }
}
