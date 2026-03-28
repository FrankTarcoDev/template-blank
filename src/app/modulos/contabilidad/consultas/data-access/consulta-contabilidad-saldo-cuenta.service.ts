import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { ConsultaContabilidadSaldoCuenta } from '../models/consulta-contabilidad-saldo-cuenta';
import { HttpParams } from '@angular/common/http';
import { API_MESSAGE } from './api-message';
import { map } from 'rxjs';
import { allMesesObj, validaArray } from 'shared-tsi';

const baseUrl = `${urlErp}/contabilidad/consultas/saldocuenta`

@Injectable({
  providedIn: 'root'
})
export class ConsultaContabilidadSaldoCuentaService {

  private api = inject(ApiService)

  findAllBySaldoCuenta(periodo: number, cuenta: string) {
    const params = new HttpParams()
      .set('periodo', periodo ?? '')
      .set('cuenta', cuenta ?? '')
    return this.api.get<ConsultaContabilidadSaldoCuenta[]>(`${baseUrl}/datos1`, params, API_MESSAGE.FIND_ALL_BY_CUENTA).pipe(
      map((response: any) => {
        const list = response.list
        if (!validaArray(list)) throw new Error('No se encontraron resultados.');
        return response.list.map(it => ({ ...it, desmes: allMesesObj[it.mes]?.toUpperCase() }))
      })
    )
  }

  findAllBySaldoCuentaMes(periodo: number, mes: number, cuenta: string) {
    const params = new HttpParams()
      .set('periodo', periodo ?? '')
      .set('mes', mes ?? '')
      .set('cuenta', cuenta ?? '')
    return this.api.get<ConsultaContabilidadSaldoCuenta[]>(`${baseUrl}/datos2`, params, API_MESSAGE.FIND_ALL_BY_CUENTA_MES).pipe(
      map((response: any) => {
        const list = response.list
        if (!validaArray(list)) throw new Error('No se encontraron resultados.');
        return response.list.map(it => ({ ...it, desmes: allMesesObj[it.mes]?.toUpperCase() }))
      })
    )
  }

  findAllBySaldoCuentaMesDetalle(periodo: number, mes: number, cuenta: string) {
    const params = new HttpParams()
      .set('periodo', periodo ?? '')
      .set('mes', mes ?? '')
      .set('cuenta', cuenta ?? '')
    return this.api.get<ConsultaContabilidadSaldoCuenta[]>(`${baseUrl}/datos3`, params, API_MESSAGE.FIND_ALL_BY_CUENTA_MES_DETALLE).pipe(
      map((response: any) => {
        const list = response.list
        if (!validaArray(list)) throw new Error('No se encontraron resultados.');
        return response.list.map(it => ({ ...it, desmes: allMesesObj[it.mes]?.toUpperCase() }))
      })
    )
  }

  findAllBySaldoCuentaAsiento(libro: string, periodo: number, mes: number, asiento: number) {
    const params = new HttpParams()
      .set('libro', libro ?? '')
      .set('periodo', periodo ?? '')
      .set('mes', mes ?? '')
      .set('asiento', asiento ?? '')
    return this.api.get<ConsultaContabilidadSaldoCuenta[]>(`${baseUrl}/datos4`, params, API_MESSAGE.FIND_ALL_BY_CUENTA_MES_ASIENTO).pipe(
      map((response: any) => {
        const list = response.list
        if (!validaArray(list)) throw new Error('No se encontraron resultados.');
        return response.list
      })
    )
  }
}
