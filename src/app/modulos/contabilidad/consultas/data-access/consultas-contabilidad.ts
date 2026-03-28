import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { API_MESSAGE } from './api-message';
import { urlErp } from '@shared/utils/general/url';
import { HttpParams } from '@angular/common/http';
import { ConsultaContabilidadCentroCosto } from '../models/consulta-contabilidad-centro-costo';
import { map } from 'rxjs';
import { CentroCostoAsientoDetalle } from '../models/centro-costo-asiento-detalle';
import { validaArray } from 'shared-tsi';

const baseUrl = `${urlErp}/contabilidad/consultas`

@Injectable({
  providedIn: 'root'
})
export class ConsultasContabilidadService {

  private api = inject(ApiService)

  findAllByCentroCosto(periodo:number, ccosto:string){
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('ccosto', ccosto ?? '')
    return this.api.get<ConsultaContabilidadCentroCosto[]>(`${baseUrl}/centrocosto/datos1`, params, API_MESSAGE.FIND_ALL_BY_CENTRO_COSTO).pipe(
      map( ( response:any) => {
        const list = response.list
        if(!validaArray(list)) throw new Error('No se encontraron resultados.');
        return list.map( it => this.procesaMeses(it) )
      })
    )
  }

  findAllByCentroCostoDetalle(periodo:number, ccosto:string, tipgas:number){
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('ccosto', ccosto ?? '')
    .set('tipgas', tipgas ?? '')
    return this.api.get<ConsultaContabilidadCentroCosto[]>(`${baseUrl}/centrocosto/datos2`, params, API_MESSAGE.FIND_ALL_BY_CCOSTO_DETALLE).pipe(
      map( ( response:any) => response?.list?.map( it => this.procesaMeses(it) ) )
    )
  }

  findAllByCentroCostoCuentaDetalle(periodo:number, ccosto:string, cuenta:string, mes:number){
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('ccosto', ccosto ?? '')
    .set('cuenta', cuenta ?? '')
    .set('mes', mes ?? '')
    return this.api.get<ConsultaContabilidadCentroCosto[]>(`${baseUrl}/centrocosto/datos3`, params, API_MESSAGE.FIND_ALL_BY_CCOSTO_CUENTA_DETALLE).pipe(
      map( ( response:any) => {
        const list = response.list
        if(!validaArray(list)) throw new Error('No se encontraron resultados.');
        return list
      } )
    )
  }

  procesaMeses(it:ConsultaContabilidadCentroCosto): ConsultaContabilidadCentroCosto {
    return {
      ...it,
      apertura: it.aperturad01,
      enero: it.enerod01 - it.eneroh01,
      febrero: it.febrerod01 - it.febreroh01,
      marzo: it.marzod01 - it.marzoh01,
      abril: it.abrild01 - it.abrilh01,
      mayo: it.mayod01 - it.mayoh01,
      junio: it.juniod01 - it.junioh01,
      julio: it.juliod01 - it.julioh01,
      agosto: it.agostod01 - it.agostoh01,
      septiembre: it.setiembred01 - it.setiembreh01,
      octubre: it.octubred01 - it.octubreh01,
      noviembre: it.noviembred01 - it.noviembreh01,
      diciembre: it.diciembred01 - it.diciembreh01
    }
  }
}
