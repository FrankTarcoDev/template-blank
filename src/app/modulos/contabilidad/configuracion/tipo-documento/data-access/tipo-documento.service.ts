import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { TDocumento } from '@contabilidad-configuracion-tipo-documento/models/tdocumento';
import { map } from 'rxjs';
import { CuentaProveedor } from '@contabilidad-configuracion-tipo-documento/models/cuenta-proveedor';
import { API_MESSAGE } from './api-message';
import { ClasesAsignablesTdocumento } from '../models/clases-tdocume';

const baseUrl = `${urlErp}/tdocume`;

@Injectable({
  providedIn: 'root'
})
export class TipoDocumentoService {

  private api = inject(ApiService)

  findAll(codigos?: any) {
    const params = new HttpParams()
      .set('codigos', codigos ?? '')
    return this.api.get<TDocumento[]>(`${baseUrl}/buscar`, params, API_MESSAGE.FIND_ALL_TIPO_DOCUMENTO).pipe(
      map( res => [... new Map(res.map(item => [item.codigo, item])).values()] )
    )
  }

  findAllForProvisionObligaciones() {
    return this.api.get<TDocumento[]>(`${baseUrl}/buscar/provicion-obligaciones`, null, API_MESSAGE.FIND_BY_ID_TIPO_DOCUMENTO)
  }

  findCuentaProveedor(tipdoc:string, codprov: string, codmon:string){
    const params = new HttpParams()
    .set('codprov', codprov ?? '')
    .set('codmon', codmon ?? '')
    return this.api.get<CuentaProveedor>(`${baseUrl}/${tipdoc}/cuenta-completo`, params, API_MESSAGE.FIND_CUENTA_PROVEEDOR)
  }

  findAllClasesAsignables(){
    return this.api.get<ClasesAsignablesTdocumento[]>(`${baseUrl}/clases`, null, API_MESSAGE.FIND_ALL_CLASES_TIPO_DOCUMENTO)
  }

  findById(codigo:string) {
    return this.api.get<TDocumento>(`${baseUrl}/${codigo}`, null, API_MESSAGE.FIND_BY_ID_TIPO_DOCUMENTO)
  }

  save(data:TDocumento) {
    return this.api.post(`${baseUrl}`, data, null, API_MESSAGE.SAVE_TIPO_DOCUMENTO)
  }

  update(data:TDocumento) {
    return this.api.put(`${baseUrl}`, data, null, API_MESSAGE.UPDATE_TIPO_DOCUMENTO)
  }

  delete(codigo:string) {
    return this.api.delete(`${baseUrl}/${codigo}`, null, API_MESSAGE.DELETE_TIPO_DOCUMENTO)
  }

  deleteClase(tdocum:string, clase:number, moneda:string){
    return this.api.delete(`${baseUrl}/${tdocum}/${clase}/${moneda}`, null, API_MESSAGE.DELETE_CLASE_TIPO_DOCUMENTO)
  }
}
