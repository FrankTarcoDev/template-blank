import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ConsultaCxp } from '../models/consulta-cxp';
import { map, Observable } from 'rxjs';
import { CuentaPagarResponse } from '../models/cuenta-pagar-response.model';
import { keyCxp, mapPathCxp } from '../utils/constantes';
import { PlanillaRequest } from '../models/cuenta-cobrar-pagar.request';
import { urlErp } from '../../../../../shared/utils/general/url';
import { ApiService } from '@shared/data-access/api.service';
import { HeaderDataSender } from '../models/data-sender';
import { asignarDeestado, asignarDesmes } from '../helpers/valida-consulta';

const baseUrl = `${urlErp}`
const baseCxp = `${baseUrl}/cuentas-por-pagar`
@Injectable({
  providedIn: 'root'
})

export class PlanillaCxpService {

  private api = inject(ApiService)

  findAll({ libro, periodo, mes, codcli, situac }: ConsultaCxp, tipo: keyCxp): Observable<CuentaPagarResponse[]> {
    const path = `${baseCxp}/${mapPathCxp[tipo]}`
    const params = new HttpParams()
      .set('situac', situac ?? '')
      .set('codcli', codcli ?? '')
    return this.api.get<CuentaPagarResponse[]>(`${path}/buscar/${libro}/${periodo}/${mes}`, params).pipe(
      map((response: CuentaPagarResponse[]) => response.map(item => ({ ...item, planilla: `${item.libro}-${item.periodo}-${item.mes?.toString().padStart(2, '0')}-${item.secuencia ?? ''}` })))
    )
  }

  findByPlanilla({ libro, periodo, mes, secuencia }: ConsultaCxp, tipo: keyCxp) {
    const path = `${baseCxp}/${mapPathCxp[tipo]}`
    return this.api.get<any>(`${path}/${libro}/${periodo}/${mes}/${secuencia}`)
  }

  findAllAprobadores(tipo: keyCxp): Observable<any[]> {
    const path = `${baseCxp}/${mapPathCxp[tipo]}`
    return this.api.get<any[]>(`${path}/usuarios-aprobacion`)
  }

  findCxpPendientesMpago(codcli?: string, nacionalidad?: string, fhasta?: string, tipmon?: string, operac?: number, tdocum?: string): Observable<any[]> {
    const params = new HttpParams()
      .set('codcli', codcli ?? '')
      .set('tipo', nacionalidad === 'AMBOS' ? '' : nacionalidad)
      .set('fhasta', fhasta ?? '')
      .set('moneda', tipmon ?? '')
      .set('mediopago', operac ?? '')
      .set('tdocume', tdocum ?? '')
    return this.api.get<any[]>(`${baseCxp}/documentos-pendientes/medio-pago`, params)
  }

  findCxpPendientesLote(data: HeaderDataSender): Observable<any[]> {
    const params = new HttpParams()
      .set('periodo', data.periodo ?? '')
      .set('mes', data.mes ?? '');

    return this.api.get<any[]>(`${baseUrl}/contabilidad/detracciones/buscar`, params).pipe(
      map((response: any[]) =>
        response.map(element => ({
          ...element,
          desmes: asignarDesmes(element.mes),
          desestado: asignarDeestado(element.estado)
        }))
      )
    );
  }

  findImportarCxp(numint: number): Observable<any[]> {
    const params = new HttpParams()
      .set('numint', numint ?? '')
    return this.api.get<any[]>(`${baseUrl}/contabilidad/detracciones/importar-docs-cxp`, params)
  }

  getDocumentosVarios() {
    return this.api.get<any>(`${urlErp}/tdocume/buscar/documentos-varios-cxp`, null).pipe(
      map((response: any) => {
        if (response != null) {
          return response.filter((element: any) => element.clase06 != null && element.clase06 === "S");
        }
        return [];
      })
    );
  }

  getDocumentosVariosCargo() {
    const params = new HttpParams()
      .set('codigos', '')
    return this.api.get<any>(`${urlErp}/tdocume/buscar`, params).pipe(
      map((response: any) => {
        if (response != null) {
          return response.filter((element: any) => element.clase06 != null && element.clase06 === "S");
        }
        return [];
      })
    );
  }

  getOperacionesDocVarios(activo?: boolean) {
    const params = new HttpParams()
      .set('activo', activo ?? true)
    return this.api.get<any>(`${urlErp}/tbancos/buscar/cuentas-por-pagar/planillas`, params)
  }

  getCuentaDocumento(tipdoc: number, codcli: string, codmon: string) {
    const params = new HttpParams()
      .set('tipdoc', tipdoc)
      .set('codcli', codcli)
      .set('codmon', codmon)
    return this.api.get<any>(`${urlErp}/documento-cobranza/obtener-cuenta`, params)
  }
}