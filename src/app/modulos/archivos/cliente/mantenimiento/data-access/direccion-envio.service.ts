import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { DireccionEnvio } from '../models/cliente-response.model';
import { ClaseCodigoGenerico } from '@archivos/shared/models/clase-codigo.model';

const baseUrl = `${urlErp}/cliente`

@Injectable({
  providedIn: 'root'
})
export class DireccionEnvioService {

  private api = inject(ApiService)

  findById(codcli:string, codenv: number) {
    return this.api.get<DireccionEnvio>(`${baseUrl}/${codcli}/direcciones-envio/${codenv}`)
  }

  save(sender: DireccionEnvio) {
    return this.api.post(`${baseUrl}/${sender.codcli}/direcciones-envio`, sender)
  }

  update(sender: DireccionEnvio) {
    return this.api.put(`${baseUrl}/${sender.codcli}/direcciones-envio/${sender.codenv}`, sender)
  }

  delete(codcli:string, codenv:number){
    return this.api.delete(`${baseUrl}/${codcli}/direcciones-envio/${codenv}`)
  }

  findAllClases(){
    return this.api.get<ClaseCodigoGenerico[]>(`${baseUrl}/direcciones-envio/clases`)
  }

  findAllCodigosByClase(clase:string){
    return this.api.get<ClaseCodigoGenerico[]>(`${baseUrl}/clases/${clase}/codigos`)
  }

}
