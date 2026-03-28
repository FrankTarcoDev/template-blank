import { inject, Injectable } from '@angular/core';
import { urlErp } from '../../../../shared/utils/general/url';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AreasResponse } from '../models/areas-response';

const baseUrl = `${urlErp}/configuracion/areas`

@Injectable({
  providedIn: 'root'
})
export class AreasService {

  private http = inject(HttpClient)

  findAll(swacti?:string):Observable<AreasResponse[]> {
    const params = new HttpParams()
    .set('swacti', swacti ?? '')
    return this.http.get<AreasResponse[]>(`${baseUrl}/buscar`, { params })
  }

}
