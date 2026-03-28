import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { FiltroSaldoCuenta } from '../models/filtro-saldo-cuenta';
import { HttpParams } from '@angular/common/http';
import { SaldoCuentaResponse } from '../models/saldo-cuenta.response';
import { urlErp } from '@shared/utils/general/url';
import { map } from 'rxjs';
import { createIDSaldo } from '../helper/fn-create-id-saldo';

const baseUrl = `${urlErp}/asiento-contable`

@Injectable({
  providedIn: 'root'
})
export class SaldoCuentaService {

  private api = inject(ApiService)

  findAll(sender:FiltroSaldoCuenta) {
    const params = new HttpParams()
    .set('cuenta', sender.cuenta ?? '')
    .set('codigo', sender.codcli ?? '')
    .set('tdocum', sender.tdocum ?? '')
    .set('periodo', sender.periodo ? sender.periodo : '')
    .set('mes', sender.mes ? sender.mes : '')
    .set('serie', sender.serie ?? '')
    .set('numero', sender.numero ?? '')
    return this.api.get<SaldoCuentaResponse[]>(`${baseUrl}/saldo-cuenta4`, params).pipe(
      map( (res) => res.map(it => ({...it, ID: createIDSaldo(it.CUENTA, it.CODIGO, it.TDOCUM, it.SERIE, it.NUMERO)})) )
    )
  }

}
