import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { CuentaPorLibrosSender, CuentasPorLibros } from '../models/cuentas-por-libros';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/cuenta-caja-chica`

@Injectable({
  providedIn: 'root'
})
export class CuentasPorLibroService {

  private api = inject(ApiService)

  findByMotivo(motivo:number) {
    const params = new HttpParams()
    .set('motivo', motivo ?? '')
    return this.api.get<CuentasPorLibros[]>(`${baseUrl}/buscar`, params, API_MESSAGE.FIND_BY_MOTIVO_CUENTAS_POR_LIBRO);
  }

  saveMasivo(sender: CuentaPorLibrosSender) {
    return this.api.post(`${baseUrl}/insert-masivo`, sender, null, API_MESSAGE.SAVE_CUENTAS_POR_LIBRO)
  }

  update(sender: CuentasPorLibros) {
    return this.api.put(baseUrl, sender, null, API_MESSAGE.UPDATE_CUENTAS_POR_LIBRO)
  }

  delete(motivo:number, cuenta: string) {
    return this.api.delete(`${baseUrl}/${motivo}/${cuenta}`, null, API_MESSAGE.DELETE_CUENTAS_POR_LIBRO)
  }
}
