import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../../../shared/data-access/api.service';
import { urlErp } from '../../../../../shared/utils/general/url';
import { HttpParams } from '@angular/common/http';
import { map } from 'rxjs';
import { formatPlanilla, validaRowCxCliente } from 'shared-tsi';

const baseUrl = `${urlErp}/cliente`

@Injectable({
  providedIn: 'root'
})
export class EstadoCuentaClienteService {

  private api = inject(ApiService)

  findCxcByCliente(codcli: string, solopendiente: boolean, incdocdes: boolean, ubicaciones: number) {
    const params = new HttpParams()
      .set('solopendientes', solopendiente ?? true)
      .set('incdocdes', incdocdes ?? true)
      .set('ubicaciones', ubicaciones ?? 1)
    return this.api.get<any>(`${baseUrl}/${codcli}/eecc`,params).pipe(
      map(resp => {
        return {
          ...resp, lista: resp.lista.map(item => ({
            ...item, situac: validaRowCxCliente(item),
            comprobante: `${item.serie} - ${item.numero}`, protes: (item.protes ?? 0) == 1 ? 'S' : 'N'
          }))
        }
      })
    )
  }

  findDetalleCxcByCliente(codcli: string, solopendiente: boolean, incdocdes: boolean, ubicaciones: number, numint) {
    const params = new HttpParams()
      .set('solopendientes', solopendiente ?? true)
      .set('incdocdes', incdocdes ?? true)
      .set('ubicaciones', ubicaciones ?? 1)
      .set('numint', numint ?? '')
    return this.api.get<any[]>(`${baseUrl}/${codcli}/eecc/detalle-cobrar`, params).pipe(
      map((resp: any) => resp.list.map(item => {
        const planilla = formatPlanilla(item.planilla)
        return ({ ...item, libro: planilla.libro, periodo: planilla.periodo, mes: planilla.mes, asiento: planilla.asiento })
      }))
    )
  }
}
