import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map, Observable, of } from 'rxjs';
import { DocumentoLog, DocumentoResponse } from '../../models/trazabilidad/documento-response.model';

const baseUrl = `${environment.apiService_Erp}/trazabilidad`

@Injectable({
  providedIn: 'root'
})
export class TrazabilidadService {

  private http = inject(HttpClient)

  getDocumentoByNumint(numint:number):Observable<DocumentoResponse[]>{
    const params = new HttpParams()
    .set('numint', numint)
    return this.http.get<DocumentoResponse[]>(`${baseUrl}/trazabilidadDoc`, {params}).pipe(
      map((response:any) => response.list)
    )
  }

  getDocumentoLogTransaccionesByNumint(numint:number):Observable<DocumentoLog[]>{
    if(!numint) return of([])
    const params = new HttpParams()
    .set('numint', numint)
    return this.http.get<DocumentoLog[]>(`${baseUrl}/v2/transaccionesLog`, {params})
  }

}
