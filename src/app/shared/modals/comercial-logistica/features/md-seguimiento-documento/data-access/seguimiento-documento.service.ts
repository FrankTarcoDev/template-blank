import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { EstructuraCdsxml } from '../models/estructura-cdsxml.model';
import { API_MESSAGE } from './api-message';
import { HttpParams } from '@angular/common/http';
import { DocumentoCabXml } from '../models/documento-cab-xml.model';
import { Observable } from 'rxjs';
const baseUrl = `${urlErp}/documento-cab-xml`;
@Injectable({
  providedIn: 'root'
})
export class SeguimientoDocumentoService {
  private api = inject(ApiService);


  findEstructuraBase(item:number){
    return this.api.get<EstructuraCdsxml>(`${urlErp}/estructura/cdsxml/obtener/${item}`, null, API_MESSAGE.FIND_ESTRUCTURA_SEGUIMIENTO_DOCUMENTO);
  }

  find(numint: number) {
    const params = new HttpParams().set('numint', numint);
    return this.api.get<DocumentoCabXml[]>(`${baseUrl}/buscar`, params, API_MESSAGE.FIND_SEGUIMIENTO_DOCUMENTO);
  }

  save(data: DocumentoCabXml){
    return this.api.post(`${baseUrl}`, data, null, API_MESSAGE.CREATE_SEGUIMIENTO_DOCUMENTO);
  }
  
  update(data: DocumentoCabXml){
    return this.api.put(`${baseUrl}`, data, null, API_MESSAGE.UPDATE_SEGUIMIENTO_DOCUMENTO);
  }

  delete(numint: number, tipo: number) {
    const params = new HttpParams().set('tipo', tipo);
    return this.api.delete(`${baseUrl}/${numint}`, params, API_MESSAGE.DELETE_SEGUIMIENTO_DOCUMENTO);
  }

  findByTipo(numint: number, tipo: number): Observable<any> {
    const params = new HttpParams().set('tipo', tipo);
    return this.api.get(`${baseUrl}/${numint}`, params, API_MESSAGE.SEARCH_SEGUIMIENTO_DOCUMENTO);
  }
}
