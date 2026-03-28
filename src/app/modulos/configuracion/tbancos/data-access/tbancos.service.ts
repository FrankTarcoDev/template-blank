import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { TBancos } from '../models/tbancos';
import { HttpParams } from '@angular/common/http';

const baseUrl = `${urlErp}/tbancos`

@Injectable({
  providedIn: 'root'
})
export class TbancosService {

  private api = inject(ApiService)

  findAll() {
    return this.api.get<TBancos[]>(`${baseUrl}/buscar`);
  }
  findOperaciones(activo: boolean){
    const params = new HttpParams().set('activo', String(activo))
    return this.api.get<any[]>(`${baseUrl}/buscar/cuentas-por-cobrar/planillas`, params)
  }

}
