import { inject, Injectable } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { PlanCuentas } from '@plan-cuentas/models/plan-cuentas-model';
import { urlErp } from '@shared/utils/general/url';
import { ApiService } from '@shared/data-access/api.service';
import { map } from 'rxjs';

const baseUrl = `${urlErp}/plan-cuentas`

@Injectable({
  providedIn: 'root'
})

export class PlanCuentasService {

  private api = inject(ApiService)

  findAllData() {
    return this.api.get<PlanCuentas[]>(`${baseUrl}/list`).pipe(
      map((response: any) => response.list)
    )
  }

  findAll(cuenta?: string, nombre?: string, moneda?: string, imputable?: boolean, codtana?:number, balance?:string, limit?: number, offset?: number) {
    const params = new HttpParams()
      .set('cuenta', cuenta ? `${cuenta}%` : '')
      .set('nombre', nombre ? `%${nombre}%` : '')
      .set('moneda', moneda ?? '')
      .set('imputable', imputable ?? false)
      .set('balance', balance ?? '')
      .set('codtana', codtana ? codtana : '')
      .set('limit', limit ?? 200)
      .set('offset', offset ?? 0)
    return this.api.get<PlanCuentas[]>(`${baseUrl}/buscar`, params)
  }

  findById(cuenta: string) {
    return this.api.get<PlanCuentas>(`${baseUrl}/${cuenta}`)
  }

  save(sender: PlanCuentas) {
    return this.api.post(`${baseUrl}`, sender)
  }

  update(sender: PlanCuentas) {
    return this.api.put(`${baseUrl}`, sender)
  }

  delete(cuenta: string) {
    return this.api.delete(`${baseUrl}/${cuenta}`)
  }
}
