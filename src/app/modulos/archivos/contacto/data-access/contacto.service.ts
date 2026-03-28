import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { map } from 'rxjs';
import { API_MESSAGE } from './api-message';
import { Contacto } from '../models/contacto.model';

const baseUrl = `${urlErp}/contacto`

@Injectable({
  providedIn: 'root'
})
export class ContactoService {

  private api = inject(ApiService)

  findAll(omiteNullEmail:boolean = true, nombre:string = '', limit:number = 1000) {
    const params = new HttpParams()
      .set('nombres', `%${nombre ?? ''}%`)
      .set('activos', true)
      .set('limit', limit)
      .set('offset', 0)
    return this.api.get<Contacto[]>(`${baseUrl}/buscar`, params, API_MESSAGE.FIND_ALL_CONTACTO).pipe(
      map((response: Contacto[]) => omiteNullEmail ? response.filter(ite => ite.email != null) : response)
    )
  }

  lastID() {
    return this.api.get(`${baseUrl}/last-id`, null, API_MESSAGE.LAST_ID_CONTACTO).pipe(
      map((response:any) => {
        if(!response) throw new Error('No se pudo obtener el último ID de contacto')
        return response.object
      })
    )
  }

  save(sender: Contacto) {
    return this.api.post(`${baseUrl}/v2`, sender, null, API_MESSAGE.SAVE_CONTACTO)
  }

  update(sender: Contacto) {
    return this.api.put(`${baseUrl}`, sender, null, API_MESSAGE.UPDATE_CONTACTO)
  }
}
