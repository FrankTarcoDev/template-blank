import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

const baseCxc = `${environment.apiService_Erp}/cuentas-por-cobrar`
const baseCxp = `${environment.apiService_Erp}/cuentas-por-pagar`

@Injectable({
  providedIn: 'root'
})
export class CuentaPorCobrarPagarService {

  private http = inject(HttpClient)

  findCxcPendientes(codcli:string, tipdoc:string, fhasta:string,tipmon?:string, operac?:string):Observable<any[]> {
    const params = new HttpParams()
    .set('codcli', codcli ?? '')
    .set('tipdoc', tipdoc ?? '')
    .set('fhasta', fhasta ?? '')
    .set('tipmon', tipmon ?? '')
    .set('operac', operac ?? '0,1')
    return this.http.get<any[]>(`${baseCxc}/documentos-pendientes-cliente-operac`, {params})
  }

  findCxpPendientes(codcli:string, tipdoc:string, fhasta:string):Observable<any[]> {
    const params = new HttpParams()
    .set('tipdoc', tipdoc ?? '')
    .set('fhasta', fhasta ?? '')
    return this.http.get<any[]>(`${baseCxp}/${codcli}/documentos-pendientes`, {params})
  }

}
