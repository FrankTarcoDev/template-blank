import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { urlErp } from '../../../../shared/utils/general/url';
import { SesionService } from 'core-tsi';
import { ApiService } from '../../../../shared/data-access/api.service';
import { calcularTotal } from '@shared/modulos/comercial-logistica/utils/funciones';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { DocumentoPadre } from '@shared/modals/comercial-logistica/features/md-documento-padre/models/documento-padre.model';

const baseUrl = `${urlErp}/cotizacion`

@Injectable({
  providedIn: 'root'
})

export class CotizacionManagerService {

  private api = inject(ApiService)
  private sesion = inject(SesionService)
  
  private get codUser () {
    return this.sesion.getCodUser()
  }

  calcular(sender: DocumentosCab): Observable<any> {
    return this.api.put(`${baseUrl}/calcular`, sender)
  }

  aprobar(numint: number): Observable<any> {
    const params = new HttpParams()
      .set('coduser', this.codUser)
    return this.api.put(`${baseUrl}/${numint}/aprobar`, null, params)
  }

  visar(numint: number): Observable<any> {
    const params = new HttpParams()
      .set('coduser', this.codUser)
    return this.api.put(`${baseUrl}/${numint}/visar`, null, params)
  }

  rechazar(numint: number, comentario: any): Observable<any> {
    const params = new HttpParams()
      .set('coduser', this.codUser)
      .set('comentario', comentario)
    return this.api.put(`${baseUrl}/${numint}/rechazar`, null, params)
  }

  anular(numint: number, comentario: string): Observable<any> {
    const params = new HttpParams()
      .set('comentario', comentario)
    return this.api.put(`${baseUrl}/${numint}/anular`, null, params)
  }

  enviarCorreo(sender: any): Observable<any> {
    return this.api.post(`${urlErp}/general/enviar-correo/cotizacion`, sender)
  }

  findAprobados(codcli: string, moneda: string, codsuc: number, femisi: string, periodo: number, mes: number) {
    const params = new HttpParams()
      .set('codcli', codcli ?? '')
      .set('moneda', moneda ?? '')
      .set('codsuc', codsuc ?? '')
      .set('femisi', femisi ?? '')
      .set('periodo', periodo ?? '')
      .set('mes', mes ?? '')
    return this.api.get<DocumentoPadre[]>(`${baseUrl}/buscar/pendientes-aprobados`, params).pipe(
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
            total: calcularTotal(det.cantid, det.preuni, det.pordes1, det.pordes2, det.pordes3, det.pordes4),
            materiales: det.materiales?.map(mat => ({
              ...mat,
              fstock: mat.fstockref
            }))
          }))
        }
        return doc
      })
    )
  }
}
