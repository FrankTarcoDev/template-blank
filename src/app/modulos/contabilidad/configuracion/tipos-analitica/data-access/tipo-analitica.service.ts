import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { TipoAnalitica } from '@contabilidad-configuracion-tipos-analitica/models/tipo-analitica.model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { urlErp } from '@shared/utils/general/url';

const urlTipoAnalisis = `${urlErp}/tipo-analisis`

@Injectable({
  providedIn: 'root'
})
export class TipoAnaliticaService {

  private http = inject(HttpClient)

  findAll(activo?: boolean): Observable<TipoAnalitica[]> {
    const params = new HttpParams()
      .set('activo', activo == null ? '' : activo)
    return this.http.get<TipoAnalitica[]>(`${urlTipoAnalisis}/buscar`, { params }).pipe(
      map(lista => lista.map(obj => ({...obj, status: obj.swacti == 'S' ? true : false})))
    )
  }

  save(sender: TipoAnalitica): Observable<any> {
    return this.http.post(urlTipoAnalisis, sender)
  }

  update(sender: TipoAnalitica): Observable<any> {
    return this.http.put(urlTipoAnalisis, sender)
  }

  delete(codigo: number): Observable<any> {
    return this.http.delete(`${urlTipoAnalisis}/${codigo}`)
  }
}
