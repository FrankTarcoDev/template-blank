import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { urlErp } from '../../../../shared/utils/general/url';
import { SesionService } from 'core-tsi';
import { ApiService } from '../../../../shared/data-access/api.service';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { DocumentoPadre } from '@shared/modals/comercial-logistica/features/md-documento-padre/models/documento-padre.model';

const baseUrl = `${urlErp}/orden-devolucion`

@Injectable({
  providedIn: 'root'
})

export class OrdenDevolucionManagerService {

  private api = inject(ApiService)
  private sesion = inject(SesionService)
  
  private get codUser () {
    return this.sesion.getCodUser()
  }

  calcular(sender: DocumentosCab): Observable<any> {
    return this.api.put(`${baseUrl}/calcular`, sender)
  }

  visar(numint: number): Observable<any> {
    const params = new HttpParams()
      .set('coduser', this.codUser)
    return this.api.put(`${baseUrl}/${numint}/visar`, null, params)
  }

  anular(numint: number, comentario: string) {
    const params = new HttpParams()
      .set('comentario', comentario)
    return this.api.put(`${baseUrl}/${numint}/anular-comentario`, null, params)
  }

  cerrar(numint: number) {
    return this.api.put(`${baseUrl}/${numint}/cerrar`, null)
  }

  findPendientes(codcli: string, moneda: string, codsuc: number, femisi: string, periodo: number, mes: number, codmot?: number) {
    const params = new HttpParams()
      .set('codcli', codcli ?? '')
      .set('moneda', moneda ?? '')
      .set('codsuc', codsuc ?? '')
      .set('femisi', femisi ?? '')
      .set('periodo', periodo ?? '')
      .set('mes', mes ?? '')
      .set('codmot', codmot ?? '')
    return this.api.get<DocumentoPadre[]>(`${baseUrl}/buscar/pendientes`, params).pipe(
      map(response => response.map(item => ({ ...item, comprobante: `${item.series} - ${item.numdoc}` })))
    )
  }
}
