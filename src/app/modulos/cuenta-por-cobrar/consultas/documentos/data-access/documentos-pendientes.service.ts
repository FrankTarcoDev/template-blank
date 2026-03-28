import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { urlErp } from '../../../../../shared/utils/general/url';
import { DocumentosPendientesFiltro } from '../models/documentos-pendientes-filtro';
import { DocumentosPendientesResponse } from '../models/documentos-pendientes-response';
import { ApiService } from '../../../../../shared/data-access/api.service';
import { API_MESSAGE } from './api-message';

const urlCtaCobrar = `${urlErp}/ctaporcobrar`

@Injectable({
  providedIn: 'root'
})

export class DocumentosPendientesService {

  private api = inject(ApiService)

  getAll(sender: DocumentosPendientesFiltro) {
    const params = new HttpParams()
      .set('tipdoc', sender.tipdoc)
      .set('docume', sender.docume)
      .set('codcli', sender.codcli)
      .set('chksaldo', sender.chksaldo)
      .set('fdesde', sender.fdesde)
      .set('fhasta', sender.fhasta)
      .set('vdesde', sender.vdesde)
      .set('vhasta', sender.vhasta)
      .set('limit', sender.limit ? sender.limit : 100)
      .set('offset', sender.offset ? sender.offset : 0)
    return this.api.get<DocumentosPendientesResponse[]>(`${urlCtaCobrar}/consultas/documentos-pendientes`, params, API_MESSAGE.FIND_ALL_DOCUMENTOS_PENDIENTES)
  }

  updateCtaCtes(sender: any) {
    return this.api.put(`${urlErp}/documento-generico/actualizar-ctasctes`, sender,null, API_MESSAGE.UPDATE_CTA_CTES)
  }

  getDcta100(numint: number): Observable<any[]> {
    return this.api.get<any[]>(`${urlErp}/dcta-100/${numint}/log/buscar`,null, API_MESSAGE.FIN_ALL_LOG_DCTA_100)
  }

  getDocumentoPendiente(numint:number){
    return this.api.get<DocumentosPendientesResponse[]>(`${urlCtaCobrar}/consultas/documentos-pendientes/${numint}`, null, API_MESSAGE.FIND_DOCUMENTO_PENDIENTE)
  }

  
}
