import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlPlanilla } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';
import { TipoPersonal } from '../models/tipo-personal.model';
import { map } from 'rxjs';

const baseUrl = `${urlPlanilla}/tipotrabajador`

@Injectable({
  providedIn: 'root'
})
export class TipoPersonalService {

  private api = inject(ApiService)

  findAll(){
    return this.api.get<TipoPersonal[]>(`${baseUrl}/buscar`, null, API_MESSAGE.FINDALL_TIPO_PERSONAL).pipe(
      map((response: any) => response.list)
    )
  }

}
