import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { API_MESSAGE } from '@contacto/data-access/api-message';
import { Contacto } from '@contacto/models/contacto.model';
import { ARCHIVOS_TYPE } from '@archivos/shared/utils/constantes-mantenimientos';

const baseProveedor = `${urlErp}/proveedor`
const baseCliente = `${urlErp}/cliente`

@Injectable({
  providedIn: 'root'
})
export class ContactoManagerService {

  private api = inject(ApiService)

  private mapPath = {
      [ARCHIVOS_TYPE.CLIENTE]: baseCliente,
      [ARCHIVOS_TYPE.PROVEEDOR]: baseProveedor,
    }

  findById(codcli:string, codcont: number) {
    return this.api.get<Contacto>(`${baseCliente}/${codcli}/contactos/${codcont}`, null, API_MESSAGE.FIND_BY_ID_CONTACTO_RELACIONADO)
  }

  save(sender: Contacto, usecase: ARCHIVOS_TYPE = ARCHIVOS_TYPE.CLIENTE) {
    return this.api.post(`${this.mapPath[usecase]}/${sender.codcli}/contactos/${sender.codcont}`, sender, null, API_MESSAGE.SAVE_CONTACTO_RELACIONADO)
  }
}
