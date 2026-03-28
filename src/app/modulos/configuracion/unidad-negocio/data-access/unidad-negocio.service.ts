import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { UnidadNegocio } from '../models/unidad-negocio.model';
import { HttpParams } from '@angular/common/http';

const baseUrl = `${urlErp}/unidad-negocio`

@Injectable({
  providedIn: 'root'
})
export class UnidadNegocioService {

  private api = inject(ApiService)

  findAll(soloactivos: boolean = true) {
    const params = new HttpParams()
    .set('soloactivos', soloactivos)
    return this.api.get<UnidadNegocio[]>(`${baseUrl}/buscar`, params);
  }

}
