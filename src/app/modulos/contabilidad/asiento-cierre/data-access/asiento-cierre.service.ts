import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { API_MESSAGE } from './api-message';
import { HttpParams } from '@angular/common/http';
import { urlErp } from '@shared/utils/general/url';
import { AsientoCierreRequest } from '../models/asiento-cierre.request';

const baseUrl = `${urlErp}/asiento-contable/asiento-cierre`

@Injectable({
  providedIn: 'root'
})
export class AsientoCierreService {

  private api = inject(ApiService)

  reboot(libro: string, periodo: number, mes: number) {
    const params = new HttpParams()
      .set('libro', libro ?? '')
      .set('periodo', periodo ?? '')
      .set('mes', mes ?? '')
    return this.api.delete(`${baseUrl}/reiniciar-generico`, params, API_MESSAGE.REBOOT_MANTENER_ASIENTO)
  }

  rebootCierre(periodo: number) {
    return this.api.delete(`${baseUrl}/reiniciar/${periodo}`, null, API_MESSAGE.REBOOT_CIERRE_MANTENER_ASIENTO)
  }

  generateCierre(sender: AsientoCierreRequest) {
    const params = new HttpParams()
      .set('libro', sender.libro ?? '')
      .set('femisi', sender.femisi ?? '')
      .set('tccompra', sender.tccompra ?? '')
      .set('tcventa', sender.tcventa ?? '')
      .set('tipocierre', sender.tipocierre ?? '')
    return this.api.put(`${baseUrl}`, null, params, API_MESSAGE.GENERATE_ASIENTO_CIERRE)
  }

  generateCierreCustom(sender: AsientoCierreRequest) {
    const params = new HttpParams()
      .set('libro', sender.libro ?? '')
      .set('femisi', sender.femisi ?? '')
      .set('tccompra', sender.tccompra ?? '')
      .set('tcventa', sender.tcventa ?? '')
      .set('tipocierre', -1)
    return this.api.put(`${baseUrl}/genera-configuracion`, null, params, API_MESSAGE.GENERATE_ASIENTO_CIERRE_CUSTOM)
  }
}
