import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';
import { BalanceGeneral } from '../models/balance-general.model';

export const baseUrl = `${urlErp}/contabilidad/configuracion/balance-general`

@Injectable({
  providedIn: 'root'
})
export class BalanceGeneralService {

  private api = inject(ApiService)

  findAll(){
    return this.api.get<BalanceGeneral[]>(`${baseUrl}/buscar`, null, API_MESSAGE.FINDALL_BALANCE_GENERAL);
  }

  findById(codigo:number){
    return this.api.get<BalanceGeneral>(`${baseUrl}/${codigo}`, null, API_MESSAGE.FINDBYID_BALANCE_GENERAL);
  }

  save(sender:BalanceGeneral){
    return this.api.post(`${baseUrl}`, sender, null, API_MESSAGE.SAVE_BALANCE_GENERAL);
  }

  update(sender:BalanceGeneral){
    return this.api.put(`${baseUrl}`, sender, null, API_MESSAGE.UPDATE_BALANCE_GENERAL);
  }

  delete(codigo:number){
    return this.api.delete(`${baseUrl}/${codigo}`, null, API_MESSAGE.DELETE_BALANCE_GENERAL);
  }

  deleteAccount(codigo:number, cuenta:string){
    return this.api.delete(`${baseUrl}/${codigo}/${cuenta}`, null, API_MESSAGE.DELETE_ACCOUNT_FROM_BALANCE_GENERAL);
  }


}
