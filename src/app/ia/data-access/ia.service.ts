import { HttpClient, HttpContext } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DocumentoRegistroCompras } from '@contabilidad/registro-compras/models/registro-compras-request';
import { urlIA } from '@shared/utils/general/url';
import { ONLY_BEARER } from 'interceptor/peticion-api.interceptor';
import { API_DESC } from 'interceptor/peticion-history.interceptor';
import { map, Observable } from 'rxjs';

const baseUrl = `${urlIA}/decode`
@Injectable({
  providedIn: 'root'
})
export class IaService {
  
  private api = inject(HttpClient)
  
  importFileIA(file: File):Observable<DocumentoRegistroCompras> {
    let formData = new FormData()
    formData.append('image', file)
    const context = new HttpContext()
    .set(ONLY_BEARER, true)
    .set(API_DESC, 'IA - Decodificar documento');
    return this.api.post<{data: DocumentoRegistroCompras}>(`${baseUrl}/document`, formData, { context }).pipe(
      map((response) => response.data)
    )
  }
}
