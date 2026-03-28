import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { urlErp } from '@shared/utils/general/url';
import { Observable } from 'rxjs';
import { PeriodoContable } from '@contabilidad-configuracion-periodos-contables/models/periodo-contable.model';
import { Modulos } from '@contabilidad-configuracion-periodos-contables/models/modulos.model';
import { PeriodoContableRequest } from '@contabilidad-configuracion-periodos-contables/models/periodo-contable-request.model';

const urlPeriodoContable = `${urlErp}/cierre`

@Injectable({
  providedIn: 'root'
})
export class PeriodoContableService {

  private http = inject(HttpClient)

  findAllByModulo(sistema: number): Observable<PeriodoContable[]> {
    const params = new HttpParams()
      .set('sistema', sistema)
    return this.http.get<PeriodoContable[]>(`${urlPeriodoContable}/v2/buscar`, { params })
  }

  findAllModulos(): Observable<Modulos[]> {
    return this.http.get<Modulos[]>(`${urlPeriodoContable}/modulos`)
  }

  insert(sender: PeriodoContableRequest): Observable<any> {
    return this.http.post(`${urlPeriodoContable}`, sender)
  }

  update(sender: PeriodoContableRequest): Observable<any> {
    return this.http.put(`${urlPeriodoContable}`, sender)
  }

  delete(sistema: number, periodo: number): Observable<any> {
    return this.http.delete(`${urlPeriodoContable}/${sistema}/${periodo}`)
  }
}
