import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { urlErp } from '@shared/utils/general/url';
import { ApiService } from '@shared/data-access/api.service';
import { Operacion } from '@contabilidad-configuracion-operaciones/models/operacion.model';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/tbancos`

@Injectable({
  providedIn: 'root'
})
export class OperacionesService {

  private api = inject(ApiService)

  findAll(clase: number, activo?: boolean) {
    const params = new HttpParams()
      .set('activo', activo ? activo : '')
      .set('clase', clase)
    return this.api.get<Operacion[]>(`${baseUrl}/buscar`, params, API_MESSAGE.FIND_ALL_OPERACIONES)
  }

  findById(codban: number) {
    return this.api.get<Operacion>(`${baseUrl}/${codban}`, null, API_MESSAGE.FIND_BY_ID_OPERACIONES)
  }

  save(sender:Operacion) {
    return this.api.post(`${baseUrl}`, sender,null, API_MESSAGE.SAVE_OPERACIONES)
  }

  update(sender:Operacion) {
    return this.api.put(`${baseUrl}`, sender,null, API_MESSAGE.UPDATE_OPERACIONES)
  }

  delete(codban:number) {
    return this.api.delete(`${baseUrl}/${codban}`, null, API_MESSAGE.DELETE_OPERACIONES)
  }

  deleteClass(codban:number, clase:number){
    return this.api.delete(`${baseUrl}/${codban}/clase/${clase}`, null, API_MESSAGE.DELETE_CLASE_OPERACIONES)
  }
}
