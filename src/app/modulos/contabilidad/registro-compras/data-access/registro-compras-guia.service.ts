import { inject, Injectable } from '@angular/core';
import { RegistroComprasGuia } from '../models/registro-compras-guia';
import { ApiService } from '@shared/data-access/api.service';
import { SesionService } from 'core-tsi';
import { urlErp } from '@shared/utils/general/url';
import { HttpParams } from '@angular/common/http';
import { RegistroComprasGuiaResponse } from '../models/registro-compras-guia-response';
import { RegistroComprasGuiaDetalle } from '../models/registro-compras-guia-detalle';

const baseUrl = `${urlErp}/compr010-guia`

@Injectable({
  providedIn: 'root'
})
export class RegistroComprasGuiaService {
  private api = inject(ApiService)
  private sesion = inject(SesionService)

  private get coduser () {
    return this.sesion.getCodUser()
  }

  asignarGuia(sender: RegistroComprasGuia) {
    sender.usuari = this.coduser
    return this.api.post(`${baseUrl}`, sender)
  }

  findAll(tipo:number, docume:number) {
    const params = new HttpParams()
    .set('tipo', tipo ?? '')
    .set('docume', docume ?? '')
    return this.api.get<RegistroComprasGuiaDetalle[]>(`${baseUrl}/buscar`, params)
  }

  findAllServicios(tipo:number, docume:number) {
    const params = new HttpParams()
    .set('tipo', tipo ?? '')
    .set('docume', docume ?? '')
    return this.api.get<RegistroComprasGuiaDetalle[]>(`${baseUrl}/buscar-guias-internas-por-servicios-vinculadas`, params)
  }

  guiasNoVinculadas(codsuc:number, codpro:string, serie?:string, numdoc?:string) {
    const params = new HttpParams()
    .set('codsuc', codsuc ?? '')
    .set('codcli', codpro ?? '')
    .set('serie', serie ?? '')
    .set('numdoc', numdoc ?? '')
    return this.api.get<RegistroComprasGuiaResponse[]>(`${baseUrl}/docs-no-asigandos`, params)
  }

  guiasServiciosNoVinculadas(codsuc:number, codpro:string, serie?:string, numdoc?:string) {
    const params = new HttpParams()
    .set('codsuc', codsuc ?? '')
    .set('codcli', codpro ?? '')
    .set('serie', serie ?? '')
    .set('numdoc', numdoc ?? '')
    return this.api.get<RegistroComprasGuiaResponse[]>(`${baseUrl}/guias-internas-por-servicios-no-asignados`, params)
  }

  delete(tipo:number, docume:number, numint:number) {
    const params = new HttpParams()
    .set('numint', numint ?? '')
    return this.api.delete(`${baseUrl}/${tipo}/${docume}`, params)
  }
}
