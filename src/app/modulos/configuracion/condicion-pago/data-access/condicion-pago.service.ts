import { inject, Injectable } from '@angular/core';
import { urlErp } from '../../../../shared/utils/general/url';
import { ApiService } from '../../../../shared/data-access/api.service';
import { CondicionPago } from '../models/condicion-pago';
import { HttpParams } from '@angular/common/http';
import { map } from 'rxjs';

const baseUrl = `${urlErp}/cpago`

@Injectable({
  providedIn: 'root'
})
export class CondicionPagoService {

  private api = inject(ApiService)

  findAll(activo?:boolean) {
    const params = new HttpParams()
    .set('codcli','')
    .set('activo', activo ?? true)
    return this.api.get<CondicionPago[]>(`${baseUrl}/buscar`, params).pipe(
      map((response:any) => response.list)
    )
  }

  findAllCompras(activo?:boolean) {
    return this.api.get<CondicionPago[]>(`${baseUrl}-compras/buscar`).pipe(
      map((response:any) => response.list)
    )
  }

}
