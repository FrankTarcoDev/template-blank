import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { urlErp, urlProduccion } from '../../../../shared/utils/general/url';
import { SesionService } from 'core-tsi';
import { ApiService } from '../../../../shared/data-access/api.service';
import { calcularTotal } from '@shared/modulos/comercial-logistica/utils/funciones';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { DocumentoPadre } from '@shared/modals/comercial-logistica/features/md-documento-padre/models/documento-padre.model';
import { OrdenPedidoAprobar } from '../models/orden-pedido-aprobar.model';

const baseUrl = `${urlErp}/ordenPedido`

@Injectable({
  providedIn: 'root'
})

export class OrdenPedidoManagerService {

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

  aprobar(sender: OrdenPedidoAprobar) {
    return this.api.put(`${baseUrl}/aprobar-desaprobar`, sender)
  }

  anular(numint: number, comentario: string) {
    const params = new HttpParams()
      .set('comentario', comentario)
    return this.api.put(`${baseUrl}/${numint}/anular`, null, params)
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

  findMaterialesPendientes(codcli: string, moneda: string, codsuc: number, femisi: string, periodo: number, mes: number, codmot?: number, swsaldo?: number) {
    const params = new HttpParams()
      .set('codcli', codcli ?? '')
      .set('moneda', moneda ?? '')
      .set('codsuc', codsuc ?? '')
      .set('femisi', femisi ?? '')
      .set('periodo', periodo ?? '')
      .set('mes', mes ?? '')
      .set('codmot', codmot ?? '')
      .set('swsaldo', swsaldo ?? 'S')
    return this.api.get<DocumentoPadre[]>(`${urlProduccion}/pedido-materiales/buscar/pendientes`, params).pipe(
      map(response => response.map(item => ({ ...item, comprobante: `${item.series} - ${item.numdoc}` })))
    )
  }

  heredar(numint: number, numints: string) {
    const params = new HttpParams()
      .set('numints', numints ?? '')
    return this.api.get<DocumentosCab>(`${baseUrl}/${numint}/heredar`, params).pipe(
      map(doc => {
        if (doc?.detallePendiente) {
          doc.detallePendiente = doc.detallePendiente.map(det => ({
            ...det,
            total: calcularTotal(det.cantid, det.preuni, det.pordes1, det.pordes2, det.pordes3, det.pordes4)
          }))
        }
        return doc
      })
    )
  }

  heredarMateriales(numint: number, numints: string) {
    const params = new HttpParams()
      .set('numints', numints ?? '')
    return this.api.get<DocumentosCab>(`${urlProduccion}/pedido-materiales/${numint}/heredar`, params).pipe(
      map(doc => {
        if (doc?.detallePendiente) {
          doc.detallePendiente = doc.detallePendiente.map(det => ({
            ...det,
            total: calcularTotal(det.cantid, det.preuni, det.pordes1, det.pordes2, det.pordes3, det.pordes4)
          }))
        }
        return doc
      })
    )
  }
}
