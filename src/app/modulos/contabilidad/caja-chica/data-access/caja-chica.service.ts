import { inject, Injectable } from '@angular/core';
import { urlErp } from '../../../../shared/utils/general/url';
import { HttpParams } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { ConsultaContabilidad } from '../../shared/models/consulta-contabilidad';
import { motivoCajaMap } from '../utils/constantes';
import { CajaChicaContableResponse } from '../models/caja-chica-contable-response';
import { CajaChicaRequest } from '../models/caja-chica-request';
import { ApiService } from '../../../../shared/data-access/api.service';
import { generatePlanilla } from 'shared-tsi';
import { DetalleMantenerAsiento } from '@contabilidad/mantener-asiento/models/mantener-asiento-request';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/caja-chica-contable`
const baseCajaChicaUrl = `${urlErp}/contabilidad/caja-chica`

@Injectable({
  providedIn: 'root'
})
export class CajaChicaService {

  private api = inject(ApiService) 

  findAllResources(){
    return this.api.get<any>(`${baseUrl}/recursos`, null, API_MESSAGE.RESOURCES_CAJA_CHICA);
  }

  save(sender:CajaChicaRequest) {
    return this.api.post<any>(`${baseUrl}`, sender, null, API_MESSAGE.SAVE_CAJA_CHICA);
  }

  update(sender:CajaChicaRequest) {
    return this.api.put<any>(`${baseUrl}`, sender, null, API_MESSAGE.UPDATE_CAJA_CHICA);
  }

  findAll(sender:ConsultaContabilidad):Observable<CajaChicaContableResponse[]> {
    sender.area = sender.area == -1 ? null : sender.area
    const params = new HttpParams()
    .set('situac', sender.situac ?? '')
    .set('codarea', sender.area ?? '')
    return this.api.get<CajaChicaContableResponse[]>(`${baseUrl}/buscar/${sender.libro}/${sender.periodo}/${sender.mes}`, params, API_MESSAGE.SEARCH_CAJA_CHICA).pipe(
      map((response:any) => response.map(item => ({...item, 
        numint: `${item.tipo ?? ''}-${item.docume ?? ''}`, 
        planilla: generatePlanilla(item),
        desmot: motivoCajaMap[item.motivo] ?? ''})) )
    )
  }

  findByTipoAndDocume(tipo:number, docume:number):Observable<CajaChicaRequest>{
    return this.api.get<CajaChicaRequest>(`${baseUrl}/${tipo}/documento/${docume}`, null, API_MESSAGE.FIND_CAJA_CHICA).pipe(
      map((response:any) => ({...response, 
        detalle: response.detalle.map((item) => ({...item, 
          numint: `${item.tipo ?? ''}-${item.docume ?? ''}`,
          planilla: generatePlanilla(item),
          serienumero: `${item.nserie ?? ''}-${item.numero ?? ''}`
        }))
      }) )
    )
  }

  generateDetail(tipo:number, docume:number){
      const params = new HttpParams()
      .set('tipo', tipo ?? '')
      .set('docu', docume ?? '')
      return this.api.get<DetalleMantenerAsiento[]>(`${baseCajaChicaUrl}/cuentas-predeterminadas`, params, API_MESSAGE.DEFAULT_ACCOUNT_CAJA_CHICA).pipe(
        map( detail => detail.map(det => ({ ...det, 
          tcambio: det.tcambio01 / det.tcambio02,
          disabledCuenta: !!det.cuenta,
          disabledCCosto: !!det.ccosto,
          disabledProyec: !!det.proyec,
          disabledSubcco: !!det.subcco,
          allDisabledCliente:true,
          disabledFecha: true,
          disabledNumero: true,
          disabledSerie: true,
          disabledTdocum: true
        })))
      );
    }

  getSaldo(tipo:number, docume:number):Observable<any> {
    const params = new HttpParams()
    .set('tipo', tipo ?? '')
    .set('docume', docume ?? '')
    return this.api.get<any>(`${baseUrl}/compr040-saldo`, params, API_MESSAGE.GET_BALANCE);
  }

}
