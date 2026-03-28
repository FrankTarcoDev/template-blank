import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ComprobantePercepcionFiltro } from '../models/comprobante-percepcion-filtro.model';
import { ComprobantePercepcionResponse } from '../models/comprobante-percepcion-response.model';
import { urlErp } from '../../../../../shared/utils/general/url';
import { throwIfEmptyArray } from 'ng-components-tsi';
import { ApiService } from '../../../../../shared/data-access/api.service';
import { ComprobanteDetallePercepcionResponse } from '../models/comprobante-detalle-percepcion-response.model copy';
import { ComprobantePercepcionSend } from '../models/comprobante-pecepcion.model';

const baseUrl = `${urlErp}/percepcion`

@Injectable({
  providedIn: 'root'
})

export class ComprobantePercepcionService {

  private api = inject(ApiService)

  findAll(sender: ComprobantePercepcionFiltro): Observable<ComprobantePercepcionResponse[]> {
    const params = new HttpParams()
      .set('situac', sender.situac)
      .set('fdesde', sender.fdesde)
      .set('fhasta', sender.fhasta)
      .set('codsuc', sender.codsuc)
      .set('estadoSunat', sender.estadoSunat)
      .set('codcli', sender.codcli)
      .set('limit', sender.limit ? sender.limit : 100)
      .set('offset', sender.offset ? sender.offset : 0)
    return this.api.get<ComprobantePercepcionResponse[]>(`${urlErp}/consultas/comprobantes-percepciones`, params)
      .pipe(throwIfEmptyArray())
  }

  findByNumint(numint: number): Observable<any> {
    return this.api.get<any>(`${baseUrl}/${numint}`).pipe(
      map(res => ({
        ...res,
        cabecera: {
          ...res.cabecera,
          codcli: res.cabecera.codigo,
          razonsocial: res.cabecera.razonc,
          tident: res.cabecera.tident,
          dident: res.cabecera.tident,
          direccion: res.cabecera.direc,
          codcob: res.cabecera.codcob,
          total_percepciones: res.cabecera.preven,
          tipcam: res.cabecera.tcambio
        }
      }))
    )
  }

  findComprobantes(sender: ComprobantePercepcionFiltro): Observable<ComprobanteDetallePercepcionResponse[]> {
    const params = new HttpParams()
      .set('codcli', sender.codcli)
      .set('fdesde', sender.fdesde)
      .set('fhasta', sender.fhasta)
    return this.api.get<ComprobanteDetallePercepcionResponse[]>(`${baseUrl}/detalle-saldo-percepcion`, params)
  }

  save(sender: ComprobantePercepcionSend) {
    return this.api.post(`${baseUrl}`, sender)
  }

  update(sender: ComprobantePercepcionSend) {
    return this.api.put(`${baseUrl}`, sender)
  }
}