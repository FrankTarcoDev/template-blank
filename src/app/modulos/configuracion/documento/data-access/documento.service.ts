import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { DocumentoResponse } from '../models/documento-response';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { SesionService } from 'core-tsi';
import { HttpParams } from '@angular/common/http';

const baseUrl = `${urlErp}/documento`

@Injectable({
  providedIn: 'root'
})
export class DocumentoService {

  private api = inject(ApiService)
  private sesion = inject(SesionService)

  private codsuc = this.sesion.getSucursalSelected() || this.sesion.getSession().codsuc

  findAllSeries(codigo: TIPO_DOCUMENTO) {
    const params = new HttpParams()
    .set('codsuc', this.codsuc)
    .set('codigo', codigo)
    return this.api.get<DocumentoResponse[]>(`${baseUrl}/buscar`, params)
  }
}
