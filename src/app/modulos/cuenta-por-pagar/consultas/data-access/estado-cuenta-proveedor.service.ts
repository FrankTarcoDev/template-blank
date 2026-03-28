import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { urlErp } from '../../../../shared/utils/general/url';
import { formatPlanilla, validaRowCxCliente } from 'shared-tsi';
import { ApiService } from '../../../../shared/data-access/api.service';
import { map } from 'rxjs';

const baseUrl = `${urlErp}/cliente`

@Injectable({
  providedIn: 'root'
})
export class EstadoCuentaProveedorService {

  private api = inject(ApiService)

  findCxpByCliente(codcli: string, solopendiente: boolean, incdocdes: boolean, ubicaciones: number) {
    const params = new HttpParams()
      .set('solopendientes', solopendiente ?? true)
      .set('incdocdes', incdocdes ?? true)
      .set('ubicaciones', ubicaciones ?? 1)
    return this.api.get<any>(`${baseUrl}/${codcli}/eecp`, params).pipe(
      map((resp:any) => {
        return resp.list.map((item) => ({...item, situac: validaRowCxCliente(item), comprobante: `${item.tipo} - ${item.docu}`}))
      })
    )
  }

  findDetalleCxpByCliente(codcli: string, solopendiente:boolean, incdocdes:boolean, ubicaciones:number, tipo:number, docu:number) {
    const params = new HttpParams()
    .set('solopendientes', solopendiente ?? true)
    .set('incdocdes', incdocdes ?? true)
    .set('ubicaciones', ubicaciones ?? 1)
    .set('tipo', tipo ?? '')
    .set('docu', docu ?? '')
    return this.api.get<any[]>(`${baseUrl}/${codcli}/eecc/detalle-pagar`,params).pipe(
      map((resp:any) => resp.list.map(item => {
        const planilla = formatPlanilla(item.planilla)
        return ({...item, libro:planilla.libro, periodo:planilla.periodo, mes: planilla.mes, asiento:planilla.asiento})
      }))
    )
  }
}
