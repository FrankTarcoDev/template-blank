import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlProduccion } from '@shared/utils/general/url';
import { MotivosOrdenProduccion } from '../models/motivos-orden-produccion';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlProduccion}/orden-produccion`

@Injectable({
  providedIn: 'root'
})
export class OrdenProduccionService {

  private api = inject(ApiService)

  findAllMotivos() {
    return this.api.get<MotivosOrdenProduccion[]>(`${baseUrl}/motivo-guia-ingreso`,null, API_MESSAGE.FIND_ALL_MOTIVOS_ORDEN_PRODUCCION )
  }

}
