import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { API_MESSAGE } from '@aviso-vencimiento-cxc/data-access/api-message';
import { HttpParams } from '@angular/common/http';
import { map } from 'rxjs';
import { SendAvisoVencimiento } from '@aviso-vencimiento-cxc/models/send-aviso-vencimiento';

const baseUrl = `${urlErp}/envio-estado-cuenta`
const baseAviso = `${urlErp}/aviso-vencimiento`
@Injectable({
  providedIn: 'root'
})
export class AvisoVencimientoManagerService {

  private api = inject(ApiService)

  checkDefault(tipniv: number, nivel: number) {
    return this.api.put(`${baseUrl}/check/${nivel}/tip/${tipniv}`, null, null, API_MESSAGE.CHECK_DEFAULT_AVISO_VENCIMIENTO)
  }

  findAllConsistencia(tipo_envio:number, codcli?:string){
    const params = new HttpParams()
    .set('tipo_envio', tipo_envio ?? '')
    .set('codcli', codcli ?? '')
    return this.api.get(`${baseAviso}/buscar`, params, API_MESSAGE.FIND_ALL_CONSISTENCIA_AVISO_VENCIMIENTO).pipe(
      map( (response:any) => {
        if(!response.object) throw new Error('No se encontraron resultados.')
        return response.object
      })
    )
  }

  sendEmailAvisoVencimiento(sender:SendAvisoVencimiento){
    return this.api.post(`${urlErp}/general/enviar-correo/v2/cxc-eecc`, sender, null, API_MESSAGE.SEND_EMAIL_AVISO_VENCIMIENTO)
  }

}
