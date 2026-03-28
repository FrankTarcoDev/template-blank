import { inject, Injectable } from '@angular/core';
import { urlErp } from '../../../../../shared/utils/general/url';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from '@shared/data-access/api.service';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/prov-100`

@Injectable({
  providedIn: 'root'
})
export class SaldosMigradosCxpService {

  private api = inject(ApiService)

  findAll(): Observable<any[]> {
    return this.api.get<any[]>(`${baseUrl}/migracion/buscar`)
  }

  delete(tipo: number, docu: number): Observable<any> {
    return this.api.delete(`${baseUrl}/migracion/${tipo}/${docu}`)
  }

  save(data: any) {
    return this.api.post(`${baseUrl}`, data, null, API_MESSAGE.SAVE)
  }

  update(data: any) {
    return this.api.put(`${baseUrl}/migrado`, data, null, API_MESSAGE.UPDATE)
  }
}
