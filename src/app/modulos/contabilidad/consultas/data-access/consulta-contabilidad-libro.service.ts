import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { ConsultaContabilidadLibro } from '../models/consulta-contabilidad-libro';
import { HttpParams } from '@angular/common/http';
import { API_MESSAGE } from './api-message';
import { CentroCostoAsientoDetalle } from '../models/centro-costo-asiento-detalle';
import { map } from 'rxjs';
import { allMesesObj, validaArray } from 'shared-tsi';

const baseUrl = `${urlErp}/contabilidad/consultas/libro`

@Injectable({
  providedIn: 'root'
})
export class ConsultaContabilidadLibroService {

  private api = inject(ApiService)

  findAllLibro(periodo: number) {
    const params = new HttpParams()
      .set('periodo', periodo ?? '')
    return this.api.get<ConsultaContabilidadLibro[]>(`${baseUrl}/datos1`, params, API_MESSAGE.FIND_ALL_LIBRO).pipe(
      map((response: any) => {
        const list = response.list
        if (!validaArray(list)) throw new Error('No se encontraron resultados.');
        return response.list
      })
    )
  }

  findAllLibroPeriodo(libro: string, periodo: number) {
    const params = new HttpParams()
      .set('periodo', periodo ?? '')
      .set('libro', libro ?? '')
    return this.api.get<ConsultaContabilidadLibro[]>(`${baseUrl}/datos2`, params, API_MESSAGE.FIND_ALL_LIBRO_PERIODO).pipe(
      map((response: any) => {
        const list = response.list
        if (!validaArray(list)) throw new Error('No se encontraron resultados.');
        return response.list.map(it => ({ ...it, desmes: allMesesObj[it.mes]?.toUpperCase() }))
      })
    )
  }

  findAllLibroPeriodoMes(libro: string, periodo: number, mes: number) {
    const params = new HttpParams()
      .set('periodo', periodo ?? '')
      .set('libro', libro ?? '')
      .set('mes', mes ?? '')
    return this.api.get<ConsultaContabilidadLibro[]>(`${baseUrl}/datos3`, params, API_MESSAGE.FIND_ALL_LIBRO_PERIODO_MES).pipe(
      map((response: any) => {
        const list = response.list
        if (!validaArray(list)) throw new Error('No se encontraron resultados.');
        return response.list.map(it => ({ ...it, desmes: allMesesObj[it.mes]?.toUpperCase() }))
      })
    )
  }

  findAllLibroAsiento(libro: string, periodo: number, mes: number, asiento: number) {
    const params = new HttpParams()
      .set('libro', libro ?? '')
      .set('periodo', periodo ?? '')
      .set('mes', mes ?? '')
      .set('asiento', asiento ?? '')
    return this.api.get<CentroCostoAsientoDetalle[]>(`${baseUrl}/datos4`, params, API_MESSAGE.FIND_ALL_BY_CCOSTO_CUENTA_ASIENTO_DETALLE).pipe(
      map((response: any) => {
        const list = response.list
        if (!validaArray(list)) throw new Error('No se encontraron resultados.');
        return response.list
      })
    )
  }

}
