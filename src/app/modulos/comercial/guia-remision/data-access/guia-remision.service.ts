import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GuiaRemisionFiltro } from '../models/guia-remision-filtro.model';
import { GuiaRemisionResponse } from '../models/guia-remision-response.model';
import { urlErp } from '@shared/utils/general/url';
import { SesionService } from 'core-tsi';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { ApiService } from '@shared/data-access/api.service';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';

const baseUrl = `${urlErp}/guia-remision`

@Injectable({
  providedIn: 'root'
})

export class GuiaRemisionService {

  private api = inject(ApiService)
  private sesion = inject(SesionService)
  
  private get codUser () {
    return this.sesion.getCodUser()
  }

  findAll(sender: GuiaRemisionFiltro): Observable<GuiaRemisionResponse[]> {
    const params = new HttpParams()
      .set('situac', sender.situac)
      .set('fdesde', sender.fdesde)
      .set('fhasta', sender.fhasta)
      .set('codsuc', sender.codsuc)
      .set('codven', sender.codven)
      .set('codmot', sender.codmot)
      .set('estadoSunat', sender.estadoSunat)
      .set('codcli', sender.codcli)
      .set('limit', sender.limit ? sender.limit : 100)
      .set('offset', sender.offset ? sender.offset : 0)
    return this.api.get<GuiaRemisionResponse[]>(`${urlErp}/consultas/guias-remision`, params)
      .pipe(throwIfEmptyArray())
  }

  findByNumint(numint: number, all?: boolean) {
    const params = new HttpParams()
      .set('all', all ? all : false)
    return this.api.get<any>(`${baseUrl}/${numint}`, params)
  }

  save(sender: DocumentosCab): Observable<any> {
    return this.api.post(baseUrl, sender)
  }

  update(sender: DocumentosCab): Observable<any> {
    return this.api.put(baseUrl, sender)
  }

  eliminar(numint: number) {
    const params = new HttpParams()
      .set('coduser', this.codUser)
    return this.api.put(`${baseUrl}/${numint}/eliminar`, params)
  }
}
