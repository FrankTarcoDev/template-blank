import { inject, Injectable } from '@angular/core';
import { urlErp } from '../../../../../shared/utils/general/url';
import { ApiService } from '../../../../../shared/data-access/api.service';
import { ComprobantePercepcionSend } from '@comercial/percepcion/comprobante-percepcion/models/comprobante-pecepcion.model';

const baseUrl = `${urlErp}/percepcion`

@Injectable({
  providedIn: 'root'
})

export class ComprobantePercepcionManagerService {

  private api = inject(ApiService)

  enviarCtaCte(numint: number) {
    return this.api.put(`${baseUrl}/enviar/ctas-ctes/${numint}`, null)
  }

  anular(sender: any) {
    return this.api.put(`${baseUrl}/anular-documento`, sender)
  }

  calcular(sender: ComprobantePercepcionSend) {
    return this.api.post(`${baseUrl}/sumar`, sender)
  }
}