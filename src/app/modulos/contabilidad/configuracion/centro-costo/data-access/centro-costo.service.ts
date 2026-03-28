import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CentroCostoRequest, CentroCostoResponse } from '@contabilidad-configuracion-centro-costo/models/centro-costo-response.model';
import { urlErp } from '@shared/utils/general/url';
import { ApiService } from '@shared/data-access/api.service';
import { API_MESSAGE } from './api-message';

const urlCentroCosto = `${urlErp}/centro-costos`

@Injectable({
  providedIn: 'root'
})
export class CentroCostoService {

  private api = inject(ApiService)

  findAll(): Observable<CentroCostoResponse[]> {
    return this.api.get<CentroCostoResponse[]>(`${urlCentroCosto}/buscar`, null, API_MESSAGE.FIND_ALL_CENTRO_COSTO)
  }

  save(sender:CentroCostoRequest){
    return this.api.post(`${urlCentroCosto}`, sender, null , API_MESSAGE.SAVE_CENTRO_COSTO)
  }

  update(sender:CentroCostoRequest){
    return this.api.put(`${urlCentroCosto}`, sender, null , API_MESSAGE.UPDATE_CENTRO_COSTO)
  }

  delete(codigo: string){
    return this.api.delete(`${urlCentroCosto}/${codigo}`, null , API_MESSAGE.DELETE_CENTRO_COSTO)
  }
}
