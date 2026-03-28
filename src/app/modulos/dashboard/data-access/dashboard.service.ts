import { inject, Injectable } from '@angular/core';
import { urlErp } from '@shared/utils/general/url';
import { Dashboard } from '../models/dashboard.model';
import { map } from 'rxjs';
import { ApiDashboardService } from '@shared/data-access/api-dashboard.service';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/dashboard`

@Injectable({
  providedIn: 'root'
})

export class DashboardService {

  private api = inject(ApiDashboardService)

  findAllPendientesSunat() {
    return this.api.get<Dashboard[]>(`${baseUrl}/aviso-de-pendientes-sunat`, null, API_MESSAGE.SEARCH_PENDIENTES_SUNAT).pipe(
      map((response: any) => response.cpe ?? [])
    )
  }

  findAllComprasPendientesRendir() {
    return this.api.get<Dashboard[]>(`${baseUrl}/compras/documentos-pendientes/regularizar`, null, API_MESSAGE.SEARCH_COMPRAS_PENDIENTES_RENDIR)
  }

  findAllSaldoPendiente() {
    return this.api.get<Dashboard[]>(`${baseUrl}/aviso-de-saldos-pendientes`, null, API_MESSAGE.SEARCH_SALDO_PENDIENTE).pipe(
      map((response: any) => {
        const data = response.saldoPendiente ?? []
        const send: Dashboard[] = data.map(it => ({ ...it, GROUP: it.MODULO }))
        return send
      })
    )
  }

  findAllKanbanPendientes() {
    return this.api.get<Dashboard[]>(`${urlErp}/kanban/buscar-pendientes`, null, API_MESSAGE.SEARCH_KANBAN_PENDIENTES).pipe(
      map((response: any[]) => response.map(item => {
        const send: Dashboard = {
          DESDOC: item.deskan,
          NUMPEN: item.cantid
        }
        return send
      }))
    )
  }

  findAllRecordatorios(tipo: number = 1) {
    return this.api.get<Dashboard[]>(`${baseUrl}/aviso-de-recordatorios/${tipo}`, null, API_MESSAGE.SEARCH_RECORDATORIOS).pipe(
      map((response: any) => response.documentos ?? [])
    )
  }

  findAllDocumentosSinRelacion() {
    return this.api.get<Dashboard[]>(`${baseUrl}/documentos-sin-relacion`, null, API_MESSAGE.SEARCH_DOCUMENTOS_SIN_RELACION).pipe(
      map(response => response.filter(cxp => cxp.NUMPEN > 0))
    )
  }

  findAllDocumentosDesaprobados() {
    return this.api.get<Dashboard[]>(`${baseUrl}/documentos-desaprobados`, null, API_MESSAGE.SEARCH_DOCUMENTOS_DESAPROBADOS).pipe(
      map(response => response.filter(cxp => cxp.NUMPEN > 0))
    )
  }

  findAllPlanillasDesaprobadas() {
    return this.api.get<Dashboard[]>(`${baseUrl}/planillas-desaprobadas`, null, API_MESSAGE.SEARCH_PLANILLAS_DESAPROBADAS).pipe(
      map(response => response.filter(cxp => cxp.NUMPEN > 0))
    )
  }

  findAllRecordatoriosCxp() {
    return this.api.get<Dashboard[]>(`${baseUrl}/planilla-pendiente-por-pagar`, null, API_MESSAGE.SEARCH_RECORDATORIOS_CXP).pipe(
      map(response => response.filter(cxp => cxp.NUMPEN > 0))
    )
  }

  findAllRecordatoriosProvision() {
    return this.api.get<Dashboard[]>(`${baseUrl}/planilla-pendiente-por-pagar-provision`, null, API_MESSAGE.SEARCH_RECORDATORIOS_PROVISION).pipe(
      map(response => response.filter(cxp => cxp.NUMPEN > 0))
    )
  }

  findAllRecordatoriosCaja() {
    return this.api.get<Dashboard[]>(`${baseUrl}/caja-hica/documentos-pendientes`, null, API_MESSAGE.SEARCH_RECORDATORIOS_CAJA).pipe(
      map(response => response.filter(cxp => cxp.NUMPEN > 0))
    )
  }
}