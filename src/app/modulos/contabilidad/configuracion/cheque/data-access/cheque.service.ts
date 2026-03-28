import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { Cheque, ChequeDetail } from '../models/cheque.model';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/tbancos-cheque`

@Injectable({
  providedIn: 'root'
})
export class ChequeService {

  private api = inject(ApiService)

  findAll(codban?:number, serie?:string, correl?:string){

    const params = new HttpParams()
    .set('codban', (!codban || codban == -1 ) ? '' : codban)
    .set('serie', serie ?? '')
    .set('correl', correl ?? '')

    return this.api.get<Cheque[]>(`${baseUrl}/buscar`, params, API_MESSAGE.FIND_ALL_CHEQUE)
  }

  save(sender:Cheque){
    return this.api.post(baseUrl, sender, null, API_MESSAGE.SAVE_CHEQUE)
  }

  update(sender:Cheque){
    return this.api.put(baseUrl, sender, null, API_MESSAGE.UPDATE_CHEQUE)
  }

  delete(codban:number, serie:string){
    const params = new HttpParams()
    .set('serie', serie)
    return this.api.delete(`${baseUrl}/${codban}`, params, API_MESSAGE.DELETE_CHEQUE)
  }

  getDetail(codban:number, situac:string, serie?:string, correl?:string, limit:number = 100, offset:number = 0){
    const params = new HttpParams()
    .set('situac', situac ?? '')
    .set('serie', serie ?? '')
    .set('correl', correl ?? '')
    .set('limit', limit)
    .set('offset', offset)
    return this.api.get<ChequeDetail[]>(`${baseUrl}/${codban}/detalle`, params, API_MESSAGE.FIND_DETAIL_CHEQUE)
  }

  updateDetail(sender: ChequeDetail){
    return this.api.put(`${baseUrl}/detalle`, sender, null, API_MESSAGE.UPDATE_DETAIL_CHEQUE)
  }

}
