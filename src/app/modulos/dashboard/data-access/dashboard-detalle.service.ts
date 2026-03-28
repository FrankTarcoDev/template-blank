import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DashProvisionObligacionesResponse } from '@dashboard/models/dash-provision-obligaciones-response';
import { DashRendicionesResponse } from '@dashboard/models/dash-rendiciones-response';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { map } from 'rxjs';
import { API_MESSAGE } from './api-message';
import { DashboardLogisticaDetalleService } from './dashboard-logistica-detalle.service';
import { CONSTANTES_DASH_LOGISTICA } from '../features/md-dash-logistica/md-dash-logistica.component';

const urlProvisiones = `${urlErp}/cotizacion/pendiente-aprobacion-planilla-provision`
const urlRendiciones = `${urlErp}/dashboard`

@Injectable({
  providedIn: 'root'
})

export class DashboardDetalleService {

  private api = inject(ApiService)
  private dashboardLogisticaDetalleService = inject(DashboardLogisticaDetalleService)

  findAllProvisiones(periodo: number, mes: number, tipo: number) {
    const params = new HttpParams()
      .set('periodo', periodo ?? -1)
      .set('mes', mes ?? -1)
      .set('tipo', tipo ?? '')
    return this.api.get<DashProvisionObligacionesResponse[]>(`${urlProvisiones}`, params, API_MESSAGE.SEARCH_DETALLE_PROVISION_OBLIGACIONES).pipe(
      map((response: DashProvisionObligacionesResponse[]) => response.map(data => ({ ...data, planilla: `${data.libro}-${data.periodo}-${data.mes?.toString().padStart(2, '0')}-${data.secuencia}` })))
    )
  }

  findAllLogistica(codcli: string, periodo: number, mes: number, tipo: number) {
    const mapLogistica: Record<number, () => any> = {
      [CONSTANTES_DASH_LOGISTICA.GI_SIN_NC.value]: () => this.dashboardLogisticaDetalleService.findGiSinNC(codcli, periodo, mes),
      [CONSTANTES_DASH_LOGISTICA.GI_SIN_PROVISION.value]: () => this.dashboardLogisticaDetalleService.findGiSinProvision(codcli, periodo, mes),
      [CONSTANTES_DASH_LOGISTICA.GI_SIN_LIQUIDAR.value]: () => this.dashboardLogisticaDetalleService.findGiSinLiquidar(codcli, periodo, mes),
      [CONSTANTES_DASH_LOGISTICA.RC_POR_VISAR.value]: () => this.dashboardLogisticaDetalleService.findRcPorVisar(codcli, periodo, mes),
      [CONSTANTES_DASH_LOGISTICA.RC_POR_ATENDER.value]: () => this.dashboardLogisticaDetalleService.findRcPorAtender(codcli, periodo, mes),
      [CONSTANTES_DASH_LOGISTICA.OC_POR_VISAR.value]: () => this.dashboardLogisticaDetalleService.findOcPorVisar(codcli, periodo, mes),
      [CONSTANTES_DASH_LOGISTICA.OC_POR_APROBAR.value]: () => this.dashboardLogisticaDetalleService.findOcPorAprobar(codcli, periodo, mes),
      [CONSTANTES_DASH_LOGISTICA.OC_POR_PAGAR.value]: () => this.dashboardLogisticaDetalleService.findOcPorPagar(codcli, periodo, mes),
      [CONSTANTES_DASH_LOGISTICA.OC_SIN_REGISTRAR_COMPRAS.value]: () => this.dashboardLogisticaDetalleService.findOcSinRegistroCompras(codcli, periodo, mes),
    }
    return mapLogistica[tipo]?.() ?? []
  }
  
  findAllRendiciones(periodo: number, mes: number, tipo: number) {
    const params = new HttpParams()
      .set('periodo', periodo ?? -1)
      .set('mes', mes ?? -1)
      .set('tipo', tipo ?? '')
    return this.api.get<DashRendicionesResponse[]>(`${urlRendiciones}/caja-hica/documentos-pendientes/detalle`, params, API_MESSAGE.SEARCH_DETALLE_RENDICIONES).pipe(
      map((response: DashRendicionesResponse[]) => response.map(data => ({ ...data, numint: `${data.tipo}-${data.docume}`, planilla: `${data.libro}-${data.periodo}-${data.mes?.toString().padStart(2, '0')}-${data.asiento}` })))
    )
  }
}