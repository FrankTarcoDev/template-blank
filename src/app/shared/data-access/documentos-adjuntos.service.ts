import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AdjuntoResponse } from '../models/adjuntos/adjunto-response.model';
import { AdjuntoRequest } from '../models/adjuntos/adjunto-request.model';
import { urlAdjuntos, urlErp } from '../utils/general/url';
import { SesionService } from 'core-tsi';
import { ApiService } from './api.service';
import { ApiReportService } from './api-report.service';
import { CategoriaAdjunto } from '@shared/models/adjuntos/categoria-adjunto.model';

const urlArchivos = `${urlAdjuntos}/archivos`
const urlAdjuntosTipo = `${urlErp}/adjuntos-tipo`

@Injectable({
  providedIn: 'root'
})

export class DocumentosAdjuntosService {

  private api = inject(ApiService)
  private apiReport = inject(ApiReportService)
  private sesion = inject(SesionService)

  // CATEGORIAS
  findAllCategorias(tipdoc:number) {
    return this.api.get<CategoriaAdjunto[]>(`${urlAdjuntosTipo}/obtener/${tipdoc}`)
  }

  findAllByTipDocAndNumint(tipdoc: number, numint: number): Observable<AdjuntoResponse[]> {
    const params = new HttpParams()
      .set('tipdoc', tipdoc)
      .set('numint', numint)
    return this.api.get<AdjuntoResponse[]>(`${urlArchivos}/${this.sesion.getIdCia()}/cab-adjuntos`, params)
  }

  saveDocumentosCab(data: AdjuntoRequest): Observable<any> {
    return this.api.post(`${urlArchivos}/${this.sesion.getIdCia()}/cab-adjunto`, data)
  }

  getAdjuntoDocumentoCab(id: number, tipdoc: number, numint: number): Observable<Blob> {
    const params = new HttpParams()
      .set('tipdoc', tipdoc)
      .set('numint', numint)
    return this.apiReport.get(`${urlArchivos}/${this.sesion.getIdCia()}/cab-adjunto/public/descargar/${id}`, params)
  }

  deleteAdjuntoDocumentoCab(id: number, tipdoc: number, numint: number): Observable<any> {
    const params = new HttpParams()
      .set('tipdoc', tipdoc)
      .set('numint', numint)
    return this.api.delete(`${urlArchivos}/${this.sesion.getIdCia()}/cab-adjunto/${id}`, params)
  }

  // COMPR010

  findAllByTipoAndDocu(tipo: number, docu: number): Observable<AdjuntoResponse[]> {
    const params = new HttpParams()
      .set('tipo', tipo)
      .set('docume', docu)
    return this.api.get<AdjuntoResponse[]>(`${urlArchivos}/${this.sesion.getIdCia()}/compr010-adjuntos`, params)
  }

  saveCompr010(data: AdjuntoRequest): Observable<any> {
    return this.api.post(`${urlArchivos}/${this.sesion.getIdCia()}/compr010-adjunto`, data)
  }

  getAdjuntoCompr010(id: number, tipo: number, docu: number): Observable<Blob> {
    const params = new HttpParams()
      .set('tipo', tipo)
      .set('docume', docu)
    return this.apiReport.get(`${urlArchivos}/${this.sesion.getIdCia()}/compr010-adjunto/public/descargar/${id}`, params)
  }

  deleteAdjuntoCompr010(id: number, tipo: number, docu: number): Observable<any> {
    const params = new HttpParams()
      .set('tipo', tipo)
      .set('docume', docu)
    return this.api.delete(`${urlArchivos}/${this.sesion.getIdCia()}/compr010-adjunto/${id}`, params)
  }

  // PLANILLA

  findAllByPlanilla(libro: string, periodo: number, mes: number, asiento: number, isPagar?: boolean): Observable<AdjuntoResponse[]> {
    const params = new HttpParams()
      .set('libro', libro)
      .set('periodo', periodo)
      .set('mes', mes)
      .set('asiento', asiento)

    const url = isPagar ? `${urlArchivos}/${this.sesion.getIdCia()}/cxp-adjunto/buscar` : `${urlArchivos}/${this.sesion.getIdCia()}/cxc-adjunto/buscar`
    return this.api.get<AdjuntoResponse[]>(url, params)
  }

  savePlanilla(data: AdjuntoRequest, isPagar?: boolean): Observable<any> {
    const url = isPagar ? `${urlArchivos}/${this.sesion.getIdCia()}/cxp-adjunto` : `${urlArchivos}/${this.sesion.getIdCia()}/cxc-adjunto`
    return this.api.post(url, data)
  }

  getAdjuntoPlanilla(id: number, libro: string, periodo: number, mes: number, asiento: number, isPagar?: boolean): Observable<Blob> {
    const params = new HttpParams()
      .set('libro', libro)
      .set('periodo', periodo)
      .set('mes', mes)
      .set('asiento', asiento)

    const url = isPagar ? `${urlArchivos}/${this.sesion.getIdCia()}/cxp-adjunto/descargar/${id}` : `${urlArchivos}/${this.sesion.getIdCia()}/cxc-adjunto/descargar/${id}`
    return this.apiReport.get(url, params)
  }

  deleteAdjuntoPlanilla(id: number, libro: string, periodo: number, mes: number, asiento: number, isPagar?: boolean): Observable<any> {
    const params = new HttpParams()
      .set('libro', libro)
      .set('periodo', periodo)
      .set('mes', mes)
      .set('asiento', asiento)

    const url = isPagar ? `${urlArchivos}/${this.sesion.getIdCia()}/cxp-adjunto/${id}` : `${urlArchivos}/${this.sesion.getIdCia()}/cxc-adjunto/${id}`
    return this.api.delete(url, params)
  }

  // INTERLOCUTOR

  findAllByCodcli(codcli: string, tipcli: string): Observable<AdjuntoResponse[]> {
    const params = new HttpParams()
      .set('tipcli', tipcli ?? '')
      .set('codcli', codcli ?? '')
    return this.api.get<AdjuntoResponse[]>(`${urlArchivos}/${this.sesion.getIdCia()}/interlocutor-adjunto/buscar`, params)
  }

  saveCliente(data: AdjuntoRequest): Observable<any> {
    return this.api.post(`${urlArchivos}/${this.sesion.getIdCia()}/interlocutor-adjunto`, data)
  }

  getAdjuntoCliente(id: number, codcli: string, tipcli: string): Observable<Blob> {
    const params = new HttpParams()
      .set('tipcli', tipcli ?? '')
      .set('codcli', codcli ?? '')
    return this.apiReport.get(`${urlArchivos}/${this.sesion.getIdCia()}/interlocutor-adjunto/descargar/${id}`, params)
  }

  deleteAdjuntoCliente(id: number, codcli: string, tipcli: string): Observable<any> {
    const params = new HttpParams()
      .set('tipcli', tipcli ?? '')
      .set('codcli', codcli ?? '')
    return this.api.delete(`${urlArchivos}/${this.sesion.getIdCia()}/interlocutor-adjunto/${id}`, params)
  }

  // ARTICULO

  findAllByCodart(tipinv: number, codart: string): Observable<AdjuntoResponse[]> {
    const params = new HttpParams()
      .set('tipinv', tipinv ?? '')
      .set('codart', codart ?? '')
    return this.api.get<AdjuntoResponse[]>(`${urlArchivos}/${this.sesion.getIdCia()}/articulo-adjuntos`, params)
  }

  saveArticulo(data: AdjuntoRequest): Observable<any> {
    return this.api.post(`${urlArchivos}/${this.sesion.getIdCia()}/articulo-adjunto`, data)
  }

  getAdjuntoArticulo(id: number, tipinv: number, codart: string): Observable<Blob> {
    const params = new HttpParams()
      .set('tipinv', tipinv ?? '')
      .set('codart', codart ?? '')
    return this.apiReport.get(`${urlArchivos}/${this.sesion.getIdCia()}/articulo-adjunto/public/descargar/${id}`, params)
  }

  deleteAdjuntoArticulo(id: number, tipinv: number, codart: string): Observable<any> {
    const params = new HttpParams()
      .set('tipinv', tipinv ?? '')
      .set('codart', codart ?? '')
    return this.api.delete(`${urlArchivos}/${this.sesion.getIdCia()}/articulo-adjunto/${id}`, params)
  }

}
