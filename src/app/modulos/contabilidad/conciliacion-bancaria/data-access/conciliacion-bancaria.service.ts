import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { Movimientos } from '../models/movimientos.model';
import { IConsultaConciliacion } from '../models/IConsultaConciliacion';
import { OperacionesBancarias } from '../models/operaciones-bancarias.model';
import { map } from 'rxjs';
import { SaldosConciliacion } from '../models/saldos-conciliacion.model';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/conciliacion-bancaria`

@Injectable({
  providedIn: 'root'
})
export class ConciliacionBancariaService {

  private api = inject(ApiService)

  getMovements({cuenta, periodo, mes, codcli}: IConsultaConciliacion) {
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('codcli', codcli ?? '')
    return this.api.get<Movimientos[]>(`${baseUrl}/${cuenta}/detalle`, params, API_MESSAGE.GET_MOVEMENTS).pipe(
      map(response => response.map( (item, i) => ({...item, selected: item.swchkconcilia == 'S', numite: i + 1 })) )
    );
  }

  getMovementsUnRegister({cuenta, periodo, mes, codcli}: IConsultaConciliacion) {
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('codcli', codcli ?? '')
    return this.api.get<Movimientos[]>(`${baseUrl}/${cuenta}/operaciones-no-registradas`, params, API_MESSAGE.GET_MOVEMENTS_UNREGISTER);
  }

  getBankOperations({cuenta, periodo, mes}: IConsultaConciliacion) {
    const params = new HttpParams()
    .set('cuenta', cuenta ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    return this.api.get<OperacionesBancarias[]>(`${baseUrl}/buscar-bancos_eecc`, params, API_MESSAGE.GET_BANK_OPERATIONS).pipe(
      map(response => response.map((op, i) => ({...op, b_debe: op.b_dh == 'D' ? op.b_importe : null, b_haber: op.b_dh == 'H' ? op.b_importe : null, numite: i + 1, selected: op.swchkconcilia == 'S', selected_auto:op.swchkautomatica == 'S' })))
    );
  }

  getBalances(cuenta:string, periodo:number, mes: number) {
    const params = new HttpParams()
    .set('periodo',periodo)
    .set('mes',mes)
    return this.api.get<SaldosConciliacion[]>(`${baseUrl}/${cuenta}/saldos/buscar`,params, API_MESSAGE.GET_BALANCES)
  }

  saveConciliacionSaldo(sender:SaldosConciliacion){
    return this.api.post(`${baseUrl}/${sender.cuenta}/saldos`,sender, null, API_MESSAGE.SAVE_CONCILIACION_SALDO)
  }

  updateConciliacionSaldo(sender:SaldosConciliacion){
    return this.api.put(`${baseUrl}/${sender.cuenta}/saldos`,sender, null, API_MESSAGE.UPDATE_CONCILIACION_SALDO)
  }

  deleteConciliacionSaldo(cuenta:string,periodo:number,mes:number){
    const params = new HttpParams()
    .set('periodo',periodo)
    .set('mes',mes)
    return this.api.delete(`${baseUrl}/${cuenta}/saldos`,params, API_MESSAGE.DELETE_CONCILIACION_SALDO)
  }

}
