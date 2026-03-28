import { inject, Injectable } from '@angular/core';
import { ClienteCredito } from '@cliente/mantenimiento/models/cliente-cxc.model';
import { Observable } from 'rxjs';
import { urlErp } from '@shared/utils/general/url';
import { ApiService } from '@shared/data-access/api.service';
import { HttpParams } from '@angular/common/http';
import { Clase } from '@archivos/cliente/mantenimiento/models/cliente-response.model';

const baseCxc = `${urlErp}/ctaporcobrar`
const baseGeneral = `${urlErp}/general/ic`
const baseUrl = `${urlErp}/cliente`

@Injectable({
  providedIn: 'root'
})

export class ClienteManagerService {

  private api = inject(ApiService)

  findCreditoByCliente(codcli: string): Observable<ClienteCredito> {
    return this.api.get<ClienteCredito>(`${baseCxc}/consultas/cliente-info/${codcli}`)
  }

  findAllRecursos() {
    return this.api.get<any>(`${baseGeneral}/recursos`)
  }

  importRUCSunat(documento: string): Observable<any> {
    return this.api.put(`${baseUrl}/public/importar-cliente-sunat/${documento}`, null)
  }

  importDNISunat(documento: string): Observable<any> {
    const params = new HttpParams().set('numero', documento ?? '')
    return this.api.put(`${baseUrl}/public/importar/dni`, null, params)
  }
}
