import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { LibroContablePeriodo } from '../models/libro-contable-periodo';
import { HttpParams } from '@angular/common/http';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/libros-contables/libro`

@Injectable({
  providedIn: 'root'
})
export class LibroContableManagerService {

  private api = inject(ApiService)

  findAllLibrosContables(libro:string, periodo: number, activo:boolean = true) {
    const params = new HttpParams()
    .set('codlib', libro ?? '')
    .set('anno', periodo ?? '')
    .set('acitvo', activo)
    return this.api.get<LibroContablePeriodo[]>(`${baseUrl}/buscar`, params, API_MESSAGE.SEARCH_LIBRO_CONTABLE_PERIODO)
  }

  update(sender:LibroContablePeriodo){
    return this.api.put(`${baseUrl}`, sender, null, API_MESSAGE.UPDATE_LIBRO_CONTABLE_PERIODO)
  }

  delete(libro:string, periodo:number, mes: number){
    return this.api.delete(`${baseUrl}/${libro}/${periodo}/${mes}`, null, API_MESSAGE.DELETE_LIBRO_CONTABLE_PERIODO)
  }
}
