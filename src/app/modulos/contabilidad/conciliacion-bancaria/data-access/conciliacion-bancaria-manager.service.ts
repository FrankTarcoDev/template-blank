import { inject, Injectable } from '@angular/core';
import { OPCIONES_OPERACIONES, TAB_TYPE } from '../utils/constantes';
import { urlErp } from '@shared/utils/general/url';
import { ApiService } from '@shared/data-access/api.service';
import { Movimientos, UpdateMovimientos } from '../models/movimientos.model';
import { UpdateOperacionesBancarias } from '../models/operaciones-bancarias.model';
import { HttpParams } from '@angular/common/http';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/conciliacion-bancaria`

@Injectable({
  providedIn: 'root'
})
export class ConciliacionBancariaManagerService {

  private api = inject(ApiService)


  markMovements(data: UpdateMovimientos[]) {
    return this.api.put(`${baseUrl}/marcar/list`, data, null, API_MESSAGE.MARK_MOVEMENTS)
  }

  markBankOperations(data: UpdateOperacionesBancarias[]) {
    return this.api.put(`${baseUrl}/marcar/list/operaciones-bancarias`, data, null, API_MESSAGE.MARK_BANK_OPERATIONS)
  }

  updateMovements(periodo_cab:number, mes_cab:number, movement: Movimientos, usecase: TAB_TYPE){
    const {libro, periodo, mes, asiento, item, sitem} = movement
    const periodo_cob = usecase == TAB_TYPE.MOVIMIENTOS_NO_REGISTRADO_BANCO ? periodo_cab : 0
    const mes_cob = usecase == TAB_TYPE.MOVIMIENTOS_NO_REGISTRADO_BANCO ? mes_cab : 0
    const params = new HttpParams()
    .set('libro', libro ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('asiento', asiento ?? '')
    .set('witem', item ?? '')
    .set('wsitem', sitem ?? '')
    .set('periodo_cob', periodo_cob)
    .set('mes_cob', mes_cob)
    return this.api.put(`${baseUrl}/marcar-no-registrado-banco`, null, params, API_MESSAGE.UPDATE_MOVEMENTS)
  }

  conciliarOperaciones(cuenta:string, periodo:number, mes:number, usecase: string) {
    const mode = usecase == OPCIONES_OPERACIONES.FECHA ? 0 : 1
    const params = new HttpParams()
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('mode', mode)
    return this.api.put(`${baseUrl}/${cuenta}/conciliar-multiuso`, null, params, API_MESSAGE.CONCILIAR_OPERATIONS)
  }

  contabilizarConciliar(cuenta:string, cuentaDestino:string, periodo:number, mes:number) {
    const params = new HttpParams()
    .set('cuentaDestino', cuentaDestino ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    return this.api.put(`${baseUrl}/${cuenta}/contabilizar`, null, params, API_MESSAGE.CONTABILIZAR_CONCILIAR)
  }

  contabilizarConciliarFlujoCaja(cuenta:string, cuentaDestino:string, periodo:number, mes:number, codflu:number, coduni:number, proyec:string) {
    const params = new HttpParams()
    .set('cuentaDestino', cuentaDestino ?? '')
    .set('periodo', periodo ?? '')
    .set('mes', mes ?? '')
    .set('codflu', codflu ?? '')
    .set('coduni',coduni ?? '')
    .set('proyec',proyec ?? '')
    return this.api.put(`${baseUrl}/${cuenta}/contabilizar/generar-flujo`, null, params, API_MESSAGE.CONTABILIZAR_CONCILIAR_FLUJO_CAJA)
  }
}
