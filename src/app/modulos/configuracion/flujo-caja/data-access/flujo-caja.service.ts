import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { FlujoCaja } from '../models/flujo-caja.model';
import { RegistroFlujoCaja } from '@contabilidad/modals/models/flujo-caja.model';
import { API_MESSAGE } from './api-message';
import { map } from 'rxjs';

const baseUrl = `${urlErp}/flujo-caja`
const baseRegistro = `${urlErp}/registro-flujo-caja`

@Injectable({
  providedIn: 'root'
})
export class FlujoCajaService {

  private api = inject(ApiService)

  findAll(soloactivos: boolean = true) {
    const params = new HttpParams()
    .set('soloactivos', soloactivos)
    return this.api.get<FlujoCaja[]>(`${baseUrl}/buscar`, params, API_MESSAGE.FIND_ALL_FLUJO_CAJA);
  }
  
  save(sender:RegistroFlujoCaja[]){
    return this.api.post(`${baseRegistro}/v2/masivo`,sender, null, API_MESSAGE.SAVE_FLUJO_CAJA)
  }

  update(obj:RegistroFlujoCaja[]){
    return this.api.put(`${baseRegistro}/v2/masivo`,obj, null, API_MESSAGE.UPDATE_FLUJO_CAJA)
  }
  
  findFlujoCajaByPlanilla(libro: string, periodo: number, mes: number,secuencia:number, item?:number) {
    const params = new HttpParams()
    .set('libro', libro ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('secuencia', secuencia ?? '')
    .set('item', item ?? -1)
    return this.api.get<RegistroFlujoCaja[]>(`${baseRegistro}/buscar`, params, API_MESSAGE.FIND_FLUJO_CAJA_BY_PLANILLA).pipe(
      map( (response: RegistroFlujoCaja[]) => response.map(item => ({...item, disabledFlujo: !!item.codflu, disabledUnidad: !!item.coduni})) )
    );
  }

}
