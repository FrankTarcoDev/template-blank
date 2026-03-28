import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { Tfactor } from '../models/tfactor.';
import { HttpParams } from '@angular/common/http';

const baseUrl = `${urlErp}/tfactor`

@Injectable({
  providedIn: 'root'
})
export class TfactorService {

  private api = inject(ApiService)

  findAll(tipo:number) {
    const params = new HttpParams()
    .set('tipo', tipo ?? '')
    return this.api.get<Tfactor[]>(`${baseUrl}/buscar`, params)
  }
}
