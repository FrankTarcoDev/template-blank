import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Clase, ClienteResponse } from '@cliente/mantenimiento/models/cliente-response.model';
import { ApiService } from '@shared/data-access/api.service';
import { Cliente } from '@cliente/mantenimiento/models/cliente.model';
import { urlErp } from '@shared/utils/general/url';
import { DetalleCredito } from 'ng-components-tsi';
import { ARCHIVOS_TYPE } from '@archivos/shared/utils/constantes-mantenimientos';

const baseUrl = `${urlErp}/cliente`
const baseProveedor = `${urlErp}/proveedor`
const baseInterlocutor = `${urlErp}/interlocutor`

@Injectable({
  providedIn: 'root',
})

export class ClienteService {

  private api = inject(ApiService)

  private mapBase = {
    [ARCHIVOS_TYPE.CLIENTE]: baseUrl,
    [ARCHIVOS_TYPE.PROVEEDOR]: `${baseProveedor}`,
    [ARCHIVOS_TYPE.INTERLOCUTOR]: `${baseInterlocutor}`,
  }

  findCliente(usecase: ARCHIVOS_TYPE, codcli?: string, razonc?: string, soloactivos?: boolean) {
    const isProveedor = usecase == ARCHIVOS_TYPE.PROVEEDOR
    const keyCodigo = isProveedor ? 'codpro' : 'codcli'

    let params = new HttpParams()
      .set(keyCodigo, codcli ? codcli : '')
      .set('razonc', razonc ? '%' + razonc + '%' : '%%')
      .set('nombres', razonc ? '%' + razonc + '%' : '%%')
      .set('soloactivos', soloactivos == null ? '' : soloactivos)

    if (usecase == ARCHIVOS_TYPE.INTERLOCUTOR) {
      params = params
        .set('limit', '350')
        .set('offset', '0')
    }

    return this.api.get<Cliente[]>(`${this.mapBase[usecase]}/buscar`, params)
  }

  findClienteByCodigo(usecase: ARCHIVOS_TYPE, codcli?: string, soloactivos?: boolean) {
    if (soloactivos == null) return this.api.get<Cliente>(`${this.mapBase[usecase]}/${codcli}`)

    const params = new HttpParams().set('soloActivos', soloactivos ?? '')
    return this.api.get<Cliente>(`${this.mapBase[usecase]}/${codcli}`, params)
  }

  findSaldoByCliente(codcli: string) {
    return this.api.get<DetalleCredito>(`${baseUrl}/${codcli}/saldo-disponible`)
  }

  findRequiredClasses() {
    return this.api.get<Clase[]>(`${baseUrl}/clases-obligatorias`)
  }

  save(usecase: ARCHIVOS_TYPE, sender: ClienteResponse) {
    return this.api.post<any>(`${this.mapBase[usecase]}`, sender)
  }

  update(usecase: ARCHIVOS_TYPE, sender: ClienteResponse) {
    return this.api.put<any>(`${this.mapBase[usecase]}/v2`, sender)
  }

  delete(usecase: ARCHIVOS_TYPE, codcli: string) {
    return this.api.delete(`${this.mapBase[usecase]}/${codcli}`)
  }
}
