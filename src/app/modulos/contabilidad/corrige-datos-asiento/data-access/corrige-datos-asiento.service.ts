import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';
import { CorrigeDatosAsiento } from '../models/corrige-datos-asientos';
import { map } from 'rxjs';
import { validaArray } from 'shared-tsi';
import { DetalleMantenerAsiento } from '@contabilidad/mantener-asiento/models/mantener-asiento-request';

const baseUrl = `${urlErp}/asiento-contable/corrige-datos`

@Injectable({
  providedIn: 'root'
})
export class CorrigeDatosAsientoService {

  private api = inject(ApiService)

  findAll(periodo: number, mes: number, cuenta: string, codcli: string) {
    const params = new HttpParams()
      .set('periodo', periodo ?? '')
      .set('mes', mes ?? '')
      .set('cuenta', cuenta ?? '')
      .set('codigo', codcli || 'CODIGONULL')
    return this.api.get<CorrigeDatosAsiento[]>(`${baseUrl}/buscar`, params, API_MESSAGE.FIND_ALL_ASIENTOS).pipe(
      map((response: CorrigeDatosAsiento[]) => {
        if (!validaArray(response)) throw new Error('No se encontraron datos para los parámetros ingresados.');
        return response.map(item => ({
          ...item,
          planilla: `${item.libro}-${item.periodo}-${item.mes?.toString().padStart(2, '0')}-${item.asiento}`,
          itemPlanilla: `${item.libro ? item.item : ''}-${item.periodo ? item.sitem : ''}`
        }))
      }
      )
    )
  }

  update(sender:DetalleMantenerAsiento){
    return this.api.put(`${baseUrl}`, sender, null, API_MESSAGE.UPDATE_CORRIGE_DATO_ASIENTO)
  }

}
