import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { urlErp } from '../../../../shared/utils/general/url';
import { SesionService } from 'core-tsi';
import { ApiService } from '../../../../shared/data-access/api.service';
import { map } from 'rxjs';
import { calcularTotal } from '@shared/modulos/comercial-logistica/utils/funciones';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { DocumentoPadre } from '@shared/modals/comercial-logistica/features/md-documento-padre/models/documento-padre.model';

const baseUrl = `${urlErp}/guia-remision`

@Injectable({
  providedIn: 'root'
})

export class GuiaRemisionManagerService {

  private api = inject(ApiService)
  private sesion = inject(SesionService)
  
  private get codUser () {
    return this.sesion.getCodUser()
  }

  calcular(sender: DocumentosCab) {
    return this.api.put(`${baseUrl}/calcular`, sender)
  }

  anular(numint: number, comentario: string) {
    const params = new HttpParams()
      .set('coduser', this.codUser)
      .set('comentario', comentario)
    return this.api.put(`${baseUrl}/${numint}/anular`, null, params)
  }

  findRelacionados(codcli: string, moneda: string, codsuc: number, femisi: string, periodo: number, mes: number, codmot?: number) {
    const params = new HttpParams()
      .set('codcli', codcli ?? '')
      .set('moneda', moneda ?? '')
      .set('codsuc', codsuc ?? '')
      .set('femisi', femisi ?? '')
      .set('periodo', periodo ?? '')
      .set('mes', mes ?? '')
      .set('codmot', codmot ?? 0)
    return this.api.get<DocumentoPadre[]>(`${baseUrl}/buscar/pendientes-relacionar`, params).pipe(
      map(response => response.map(item => ({ ...item, comprobante: `${item.serie} - ${item.numero}` })))
    )
  }
  heredar(numint: number,numints: string){
    const params = new HttpParams()
      .set('numints', numints)
    return this.api.get(`${baseUrl}/${numint}/heredar`, params)
  }
  enviarKardex(numint: number) {
    return this.api.put(`${baseUrl}/${numint}/enviar-kardex-guia`)
  }
}
