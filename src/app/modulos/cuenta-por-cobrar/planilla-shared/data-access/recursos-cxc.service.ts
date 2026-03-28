import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';

@Injectable({
  providedIn: 'root'
})
export class RecursosCxcService {
  private api = inject(ApiService)
  getDocumentosVarios(){
    return this.api.get<any>(`${urlErp}/documento-cobranza/documentos-varios`, null, API_MESSAGE.FIND_ALL_DOCUMENTOS_VARIOS)
  }
  getOperacionesDocVarios(activo?: boolean){
    const params = new HttpParams()
    .set('activo', activo ?? true)
    return this.api.get<any>(`${urlErp}/tbancos/buscar/cuentas-por-cobrar/documentos-varios`, params, API_MESSAGE.FIND_ALL_OPERACIONES_DOCUMENTOS_VARIOS)
  }
  getCuentaDocumento(tipdoc:number, codcli:string, codmon:string){
    const params = new HttpParams()
    .set('tipdoc', tipdoc)
    .set('codcli', codcli)
    .set('codmon', codmon)
    return this.api.get<any>(`${urlErp}/documento-cobranza/obtener-cuenta`, params, API_MESSAGE.FIND_CUENTA_DOCUMENTOS_VARIOS)
  }
  getDocumentosCobranzaByTipdoc(tipdoc:number){
    return this.api.get<any>(`${urlErp}/documento-cobranza/${tipdoc}`, null, API_MESSAGE.FIND_ALL_DOCUMENTOS_COBRANZA_BY_TIPDOC)
  }
  getOperacionesEnviosBancos(activo?: boolean){
    const params = new HttpParams()
    .set('activo', activo ?? true)
    return this.api.get<any>(`${urlErp}/tbancos/buscar/cuentas-por-cobrar/envio-bancos`, params, API_MESSAGE.FIND_ALL_OPERACIONES_ENVIO_BANCOS)
  }
  getDocumentosCobranza(){
     return this.api.get<any>(`${urlErp}/documento-cobranza/buscar`, null, API_MESSAGE.FIND_ALL_DOCUMENTOS_COBRANZA)
  }
  getOperacionesBancarias(){
     return this.api.get<any>(`${urlErp}/tbancos/buscar/operaciones-bancarias`, null, API_MESSAGE.FIND_ALL_OPERACIONES_BANCARIAS)
  }
}
