import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { AvisoVencimiento } from '@aviso-vencimiento-cxc/models/aviso-vencimiento.model';
import { API_MESSAGE } from '@aviso-vencimiento-cxc/data-access/api-message';

const baseUrl = `${urlErp}/envio-estado-cuenta`

@Injectable({
  providedIn: 'root'
})
export class AvisoVencimientoService {

  private api = inject(ApiService)

  findAll() {
    return this.api.get<AvisoVencimiento[]>(`${baseUrl}/buscar`, null, API_MESSAGE.FIND_ALL_AVISO_VENCIMIENTO)
  }

  findById(tipniv:number, nivel:number) {
    return this.api.get<AvisoVencimiento>(`${baseUrl}/${nivel}/tip/${tipniv}`, null, API_MESSAGE.FIND_BY_ID_AVISO_VENCIMIENTO)
  }
  save(sender:AvisoVencimiento) {
    return this.api.post(`${baseUrl}`, sender, null, API_MESSAGE.SAVE_AVISO_VENCIMIENTO)
  }
  
  update(sender:AvisoVencimiento) {
    return this.api.put(`${baseUrl}`, sender, null, API_MESSAGE.UPDATE_AVISO_VENCIMIENTO)
  }

  delete(tipniv:number, nivel:number) {
    return this.api.delete(`${baseUrl}/eliminar/${nivel}/tip/${tipniv}`, null, API_MESSAGE.DELETE_AVISO_VENCIMIENTO)
  }

}
