import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { urlErp } from '../../../utils/general/url';

@Injectable({
  providedIn: 'root'
})
export class RecursosCuentaCobrarPagarService {

  private http = inject(HttpClient)

  getDocumentosCobranza(limit?: number, offset?: number): Observable<any[]> {
    const params = new HttpParams()
      .set('limit', limit ?? 60)
      .set('offset', offset ?? 0)
    return this.http.get<any[]>(`${urlErp}/documento-cobranza/consultar`, { params })
  }

  getTipoDocumentoForServiceV2(codigos: any) {
    const params = new HttpParams()
      .set('codigos', codigos)
    return this.http.get<any[]>(`${urlErp}/tdocume/buscar`, { params })
  }

  getMediosPago(activo: boolean) {
    const params = new HttpParams()
      .set('activo', activo)
    return this.http.get<any>(`${urlErp}/medios-pago/buscar`, { params })
  }
  getUbicaciones() {
    return this.http.get<any>(`${urlErp}/ubicacion/buscar`)
  }

  obtenerCuenta(tipdoc: any, codprov: any, codmon: any) {
    const params = new HttpParams()
      .set('codprov', codprov)
      .set('codmon', codmon)
    return this.http.get<any>(`${urlErp}/tdocume/${tipdoc}/cuenta`, { params })
  }
}