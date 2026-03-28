import { inject, Injectable } from '@angular/core';
import { urlErp } from '@shared/utils/general/url';
import { ApiService } from '@shared/data-access/api.service';
import { Entidad, TipoCuentas } from '../models/entidad';
import { HttpParams } from '@angular/common/http';

const baseUrl = `${urlErp}/general/entidades-financieras`;
const base2 = `${urlErp}/entidades-financieras`

@Injectable({
  providedIn: 'root'
})
export class EntidadesService {

  private api = inject(ApiService)

  findAll() {
    return this.api.get<Entidad[]>(`${baseUrl}`)
  }

  findAllEstandarizado(activo?:string, bannac?:string) {
    const params = new HttpParams()
    .set('activo', activo ?? '')
    .set('bannac', bannac ?? '')
    return this.api.get<Entidad[]>(`${base2}/buscar-estandarizado`, params)
  }

  findAllTipoCuentas() {
    return this.api.get<TipoCuentas[]>(`${baseUrl}/tipo-cuentas`)
  }
}
