import { inject, Injectable } from '@angular/core';
import { urlErp } from '../../../../shared/utils/general/url';
import { GeneraRetencion } from '../models/genera-retencion';
import { map, Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ApiService } from '@shared/data-access/api.service';
import { RetencionResponse } from '../models/retencion-response';
import { ConsultaContabilidad } from '@contabilidad/shared/models/consulta-contabilidad';
import { LibrosContables } from '@contabilidad/mantener-asiento/utils/constantes';
import { API_MESSAGE } from './api-message';
import { RetencionRequest } from '../models/retencion-request';

const baseUrl = `${urlErp}/retencion`

@Injectable({
  providedIn: 'root'
})
export class RetencionService {
  private api = inject(ApiService)

  findAll(sender:ConsultaContabilidad) {
    const params = new HttpParams()
    .set('libro', sender.libro ?? LibrosContables.REGISTRO_RETENCIONES)
    .set('periodo', sender.periodo ?? '')
    .set('mes', sender.mes ?? '')
    .set('situac', sender.situac ?? '')
    return this.api.get<RetencionResponse[]>(`${baseUrl}/buscar`, params, API_MESSAGE.FINDALL_RETENCION).pipe(
      map( response => response.map(item =>  ({...item, planilla: `${item.libro}-${item.periodo}-${item.mes?.toString().padStart(2, '0')}-${item.asiento}`})) )
    )
  }

  generaPlanillaRetencion(sender:GeneraRetencion):Observable<any> {
    return this.api.put(`${baseUrl}/genera-planilla-pago`, sender,null, API_MESSAGE.GENERATE_RETENCION)
  }
  
  findById(numint:number) {
    return this.api.get<RetencionRequest>(`${baseUrl}/${numint}`, null, API_MESSAGE.FIND_BY_ID_RETENCION)
  }

  save(sender:RetencionRequest) {
    return this.api.post(`${baseUrl}`, sender, null, API_MESSAGE.SAVE_RETENCION)
  }

  update(sender:RetencionRequest) {
    return this.api.put(`${baseUrl}`, sender, null, API_MESSAGE.UPDATE_RETENCION)
  }

  deleteDetalle(numint:number, item:number){
    return this.api.delete(`${baseUrl}/${numint}/detalle/${item}`, null, API_MESSAGE.DELETE_DETALLE_RETENCION)
  }
}
