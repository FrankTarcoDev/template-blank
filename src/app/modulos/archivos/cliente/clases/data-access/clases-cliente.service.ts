import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { ClasesClienteResponse } from '../models/clases-cliente-response';
import { CodigosClienteResponse } from '../models/codigos-cliente-response';
import { throwIfEmptyArray } from 'ng-components-tsi';

const baseUrl = `${urlErp}/clases-genericas/interlocutor-comercial`

@Injectable({
  providedIn: 'root'
})

export class ClasesClienteService {

  private api = inject(ApiService)

  findAll(tipcli: string) {
    return this.api.get<ClasesClienteResponse[]>(`${baseUrl}/${tipcli}/clases`)
      .pipe(throwIfEmptyArray())
  }

  findAllCodigos(tipcli: string, clase: number) {
    return this.api.get<CodigosClienteResponse[]>(`${baseUrl}/${tipcli}/clases/${clase}/codigos`)
      .pipe(throwIfEmptyArray())
  }

  save(sender: ClasesClienteResponse) {
    return this.api.post(`${baseUrl}/${sender.tipcli}/clases`, sender)
  }

  update(sender: ClasesClienteResponse) {
    return this.api.put(`${baseUrl}/${sender.tipcli}/clases`, sender)
  }

  delete(tipcli: string, clase: number) {
    return this.api.delete(`${baseUrl}/${tipcli}/clases/${clase}`)
  }

  saveCode(sender: CodigosClienteResponse) {
    return this.api.post(`${baseUrl}/${sender.tipcli}/clases/codigos`, sender)
  }

  updateCode(sender: CodigosClienteResponse) {
    return this.api.put(`${baseUrl}/${sender.tipcli}/clases/codigos`, sender)
  }

  deleteCode(tipcli: string, clase: number, codigo: string) {
    return this.api.delete(`${baseUrl}/${tipcli}/clases/${clase}/codigos/${codigo}`)
  }
}
