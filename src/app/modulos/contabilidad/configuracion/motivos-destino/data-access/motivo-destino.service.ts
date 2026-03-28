import { inject, Injectable } from "@angular/core"
import { ApiService } from "@shared/data-access/api.service"
import { urlErp } from "@shared/utils/general/url"
import { MotivoDestino } from "../models/motivo-destino.model"
import { HttpParams } from "@angular/common/http"
import { API_MESSAGE } from "./api-message"

const baseUrl = `${urlErp}/motivo-destino`

@Injectable({
  providedIn: 'root'
})
export class MotivoDestinoService {

  private api = inject(ApiService)

  findAll(activo?: boolean){
    const params = new HttpParams()
      .set('activo', activo == null ? '' : activo)
    return this.api.get<MotivoDestino[]>(`${baseUrl}/buscar`, params, API_MESSAGE.FIND_ALL_MOTIVO_DESTINO)
  }

  save(sender: MotivoDestino) {
    return this.api.post(baseUrl, sender, null, API_MESSAGE.SAVE_MOTIVO_DESTINO)
  }

  update(sender: MotivoDestino) {
    return this.api.put(baseUrl, sender, null, API_MESSAGE.UPDATE_MOTIVO_DESTINO)
  }

  delete(codmot: number) {
    return this.api.delete(`${baseUrl}/${codmot}`, null, API_MESSAGE.DELETE_MOTIVO_DESTINO)
  }

}
