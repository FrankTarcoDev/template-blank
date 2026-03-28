import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { OrdenDevolucionResponse } from '../models/orden-devolucion-response.model';
import { OrdenDevolucionFiltro } from '../models/orden-devolucion-filtro.model';
import { urlErp } from '../../../../shared/utils/general/url';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { ApiService } from '../../../../shared/data-access/api.service';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { calcularTotal } from '@shared/modulos/comercial-logistica/utils/funciones';

const baseUrl = `${urlErp}/orden-devolucion`

@Injectable({
  providedIn: 'root'
})

export class OrdenDevolucionService {

  private api = inject(ApiService)

  findAll(sender: OrdenDevolucionFiltro): Observable<OrdenDevolucionResponse[]> {
    const params = new HttpParams()
      .set('situac', sender.situac)
      .set('fdesde', sender.fdesde)
      .set('fhasta', sender.fhasta)
      .set('codsuc', sender.codsuc)
      .set('codven', sender.codven)
      .set('lugemi', sender.lugemi)
      .set('codcli', sender.codcli)
      .set('limit', sender.limit ? sender.limit : 100)
      .set('offset', sender.offset ? sender.offset : 0)
    return this.api.get<OrdenDevolucionResponse[]>(`${baseUrl}/buscar`, params)
      .pipe(throwIfEmptyArray())
  }

  findByNumint(numint: number, all?: boolean): Observable<any> {
    const params = new HttpParams()
      .set('all', all ? all : false)
    return this.api.get<any>(`${urlErp}/ordenPedido/${numint}`, params).pipe(
      map((res: any) => ({
        ...res,
        detalle: res.detalle.map(det => ({ ...det, total: calcularTotal(det.cantid, det.preuni, det.pordes1, det.pordes2, det.pordes3, det.pordes4) }))
      }))
    )
  }

  save(sender: DocumentosCab): Observable<any> {
    return this.api.post(baseUrl, sender)
  }

  update(sender: DocumentosCab): Observable<any> {
    return this.api.put(baseUrl, sender)
  }
}
