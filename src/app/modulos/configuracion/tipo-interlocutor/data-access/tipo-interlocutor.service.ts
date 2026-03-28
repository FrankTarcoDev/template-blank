import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { TipoInterlocutor } from '../models/tipo-interlocutor';

const baseUrl = `${urlErp}/general/tipo-interlocutor`

@Injectable({
  providedIn: 'root'
})
export class TipoInterlocutorService {

  private api = inject(ApiService)

  findAll() {
    return this.api.get<TipoInterlocutor[]>(`${baseUrl}`)
  }

}
