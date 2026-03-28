import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';
import { ClaseContacto } from '@contacto/models/contacto-clase.model';
import { ClaseCodigoGenerico } from '@archivos/shared/models/clase-codigo.model';

const baseUrl = `${urlErp}/contacto`
const baseCliente = `${urlErp}/cliente`

@Injectable({
  providedIn: 'root'
})
export class ContactoDetalleService {

  private api = inject(ApiService)

  findAllClases() {
    return this.api.get<ClaseCodigoGenerico[]>(`${baseUrl}/clases`, null, API_MESSAGE.FIND_ALL_CLASES)
  }

  findAllCodigosByClase(clase: string) {
    return this.api.get<ClaseCodigoGenerico[]>(`${baseUrl}/clases/${clase}/codigos`, null, API_MESSAGE.FIND_ALL_CODIGOS_BY_CLASE)
  }

  saveClass(sender: ClaseContacto) {
    return this.api.post(`${baseCliente}/${sender.codcli}/contactos/${sender.codcont}/clases`, sender, null, API_MESSAGE.SAVE_CLASE_CONTACTO)
  }

  deleteClass(codcli:string, codcont:number, clase:number, codigo:number){
    return this.api.delete(`${baseCliente}/${codcli}/contactos/${codcont}/clases/${clase}/codigos/${codigo}`, null, API_MESSAGE.DELETE_CLASE_CONTACTO)
  }
}
