import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { GananciaPerdidaFuncion } from '../models/ganancia-perdida-funcion.model';
import { API_MESSAGE } from './api-message';

export const baseUrl = `${urlErp}/contabilidad/configuracion/ganancia-perdida-funcion`

@Injectable({
  providedIn: 'root'
})
export class GananciaPerdidaFuncionService {

  private api = inject(ApiService)

  findAll(){
    return this.api.get<GananciaPerdidaFuncion[]>(`${baseUrl}/buscar`, null, API_MESSAGE.FINDALL_GANANCIA_PERDIDA_FUNCION);
  }

  findById(codigo:number){
    return this.api.get<GananciaPerdidaFuncion>(`${baseUrl}/${codigo}`, null, API_MESSAGE.FINDBYID_GANANCIA_PERDIDA_FUNCION);
  }

  save(sender:GananciaPerdidaFuncion){
    return this.api.post(`${baseUrl}`, sender, null, API_MESSAGE.SAVE_GANANCIA_PERDIDA_FUNCION);
  }

  update(sender:GananciaPerdidaFuncion){
    return this.api.put(`${baseUrl}`, sender, null, API_MESSAGE.UPDATE_GANANCIA_PERDIDA_FUNCION);
  }

  delete(codigo:number){
    return this.api.delete(`${baseUrl}/${codigo}`, null, API_MESSAGE.DELETE_GANANCIA_PERDIDA_FUNCION);
  }

  deleteAccount(codigo:number, cuenta:string){
    return this.api.delete(`${baseUrl}/${codigo}/${cuenta}`, null, API_MESSAGE.DELETE_ACCOUNT_FROM_GANANCIA_PERDIDA_FUNCION);
  }


}
