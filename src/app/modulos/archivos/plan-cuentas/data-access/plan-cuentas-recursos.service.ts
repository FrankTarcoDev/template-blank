import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ColumnaCompras, ColumnaVentas, TipoAnalitica, TipoGastos } from '@plan-cuentas/models/plan-cuentas-recursos';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { PlanCuentas } from '../models/plan-cuentas-model';
import { map } from 'rxjs';

const baseUrl = `${urlErp}/plan-cuentas`

@Injectable({
  providedIn: 'root'
})

export class PlanCuentasRecursosService {

  private api = inject(ApiService)

  findAll() {
    return this.api.get<PlanCuentas[]>(`${baseUrl}/list`).pipe(
      map((res: any) => res.list)
    )
  }

  findAllTipoGasto() {
    return this.api.get<TipoGastos[]>(`${baseUrl}/tipo-gastos/buscar`)
  }

  findAllTipoAnalitica(activo?: boolean) {
    const param = new HttpParams().set('activo', activo ?? '')
    return this.api.get<TipoAnalitica[]>(`${urlErp}/tipo-analisis/buscar`, param)
  }

  findAllColumnasVentas() {
    return this.api.get<ColumnaVentas[]>(`${baseUrl}/columnas-ventas`)
  }

  findAllColumnaCompras() {
    return this.api.get<ColumnaCompras[]>(`${baseUrl}/columnas-compras`)
  }
}
