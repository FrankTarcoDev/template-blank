import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
const baseCxc = `${urlErp}/cuentas-por-cobrar`
const baseCxp = `${urlErp}/cuentas-por-pagar`
@Injectable({
  providedIn: 'root'
})
export class CuentaPorCobrarService {
  private api = inject(ApiService);
  constructor() { }
  findCxcPendientes(codcli:string, tipdoc:string, fhasta:string,tipmon?:string, operac?:string){
    const params = new HttpParams()
    .set('codcli', codcli ?? '')
    .set('tipdoc', tipdoc ?? '')
    .set('fhasta', fhasta ?? '')
    .set('tipmon', tipmon ?? '')
    .set('operac', operac ?? '0,1')
    return this.api.get<any[]>(`${baseCxc}/documentos-pendientes-cliente-operac`, params)
  }

  findCxpPendientes(codcli:string, tipdoc:string, fhasta:string) {
    const params = new HttpParams()
    .set('tipdoc', tipdoc ?? '')
    .set('fhasta', fhasta ?? '')
    return this.api.get<any[]>(`${baseCxp}/${codcli}/documentos-pendientes`, params)
  }
}
