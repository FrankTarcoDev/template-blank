import { inject, Injectable } from '@angular/core';
import { CuentaAnalisisRequest } from '@contabilidad/ajuste-diferencia-cambio/cuenta-analisis/models/cuenta-analisis.request';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { API_MESSAGE } from './api-message';
import { DiferenciaCambioCuentaRequest } from '@contabilidad/ajuste-diferencia-cambio/cuenta/models/diferencia-cambio-cuenta.request';

const baseUrl = `${urlErp}/contabilidad/diferencia-cambio`

@Injectable({
  providedIn: 'root'
})
export class DiferenciaCambioService {

  private api = inject(ApiService)

  accountTAnalitica(sender:CuentaAnalisisRequest) {
    return this.api.post(`${baseUrl}/tipo-analitica`, sender, null, API_MESSAGE.ACCOUNT_CUENTA_ANALITYCS)
  }

  accountCuentas(sender:DiferenciaCambioCuentaRequest) {
    return this.api.post(`${baseUrl}/cuentas`, sender, null, API_MESSAGE.ACCOUNT_CUENTA)
  }

  accountDolarizacion(sender:DiferenciaCambioCuentaRequest) {
    return this.api.post(`${baseUrl}/dolarizacion-cuentas-soles`, sender, null, API_MESSAGE.ACCOUNT_DOLARIZACION)
  }

  accountDolarizacionCuenta(sender:CuentaAnalisisRequest) {
    return this.api.post(`${baseUrl}/dolarizacion-cuentas-soles-global`, sender, null, API_MESSAGE.ACCOUNT_DOLARIZACION_CUENTA)
  }

  accountDolarizacionTAnalitica(sender:DiferenciaCambioCuentaRequest) {
    return this.api.post(`${baseUrl}/dolarizacion-cuentas-soles-detalle`, sender, null, API_MESSAGE.ACCOUNT_DOLARIZACION_T_ANALITICA)
  }

  accountRedondeo(sender:DiferenciaCambioCuentaRequest) {
    return this.api.post(`${baseUrl}/redondeo-cuentas-soles-dolares`, sender, null, API_MESSAGE.ACCOUNT_REDONDEO)
  }
}
