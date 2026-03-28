import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DashProvisionObligacionesResponse } from '@dashboard/models/dash-provision-obligaciones-response';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { map } from 'rxjs';
import { API_MESSAGE } from './api-message';
import { DashLogisticaResponse } from '@dashboard/models/dash-logistica-response';

@Injectable({
    providedIn: 'root'
})

export class DashboardLogisticaDetalleService {

    private api = inject(ApiService)

    findGiSinNC(codcli: string, periodo: number, mes: number) {
        const params = new HttpParams()
            .set('codcli', codcli ?? '')
            .set('periodo', periodo ?? -1)
            .set('mes', mes ?? -1)
        return this.api.get<DashLogisticaResponse[]>(`${urlErp}/guia-interna/buscar-pendientes-compra-provicion-contable`, params, API_MESSAGE.SEARCH_DETALLE_PROVISION_OBLIGACIONES).pipe(
            map((response: DashLogisticaResponse[]) => response.map(data => ({ ...data, comprobante: `${data.series}-${data.numdoc}` })))
        )
    }

    findGiSinProvision(codcli: string, periodo: number, mes: number) {
        const params = new HttpParams()
            .set('codcli', codcli ?? '')
            .set('periodo', periodo ?? -1)
            .set('mes', mes ?? -1)
        return this.api.get<DashLogisticaResponse[]>(`${urlErp}/guia-interna/buscar-pendientes-devolucion-provicion-contable`, params, API_MESSAGE.SEARCH_DETALLE_PROVISION_OBLIGACIONES).pipe(
            map((response: DashLogisticaResponse[]) => response.map(data => ({ ...data, comprobante: `${data.series}-${data.numdoc}` })))
        )
    }

    findGiSinLiquidar(codcli: string, periodo: number, mes: number) {
        const params = new HttpParams()
            .set('codcli', codcli ?? '')
            .set('periodo', periodo ?? -1)
            .set('mes', mes ?? -1)
        return this.api.get<DashLogisticaResponse[]>(`${urlErp}/guia-interna/buscar-pendientes-liquidar-por-importacion`, params, API_MESSAGE.SEARCH_DETALLE_PROVISION_OBLIGACIONES).pipe(
            map((response: DashLogisticaResponse[]) => response.map(data => ({ ...data, comprobante: `${data.series}-${data.numdoc}` })))
        )
    }

    findRcPorVisar(codcli: string, periodo: number, mes: number) {
        const params = new HttpParams()
            .set('codcli', codcli ?? '')
            .set('periodo', periodo ?? -1)
            .set('mes', mes ?? -1)
        return this.api.get<DashLogisticaResponse[]>(`${urlErp}/cotizacion/req-compra-emitidos-pendientes-de-visar`, params, API_MESSAGE.SEARCH_DETALLE_PROVISION_OBLIGACIONES).pipe(
            map((response: DashLogisticaResponse[]) => response.map(data => ({ ...data, comprobante: `${data.series}-${data.numdoc}` })))
        )
    }

    findRcPorAtender(codcli: string, periodo: number, mes: number) {
        const params = new HttpParams()
            .set('codcli', codcli ?? '')
            .set('periodo', periodo ?? -1)
            .set('mes', mes ?? -1)
        return this.api.get<DashLogisticaResponse[]>(`${urlErp}/cotizacion/req-compras-visadas-sin-orden-compra`, params, API_MESSAGE.SEARCH_DETALLE_PROVISION_OBLIGACIONES).pipe(
            map((response: DashLogisticaResponse[]) => response.map(data => ({ ...data, comprobante: `${data.series}-${data.numdoc}` })))
        )
    }

    findOcPorVisar(codcli: string, periodo: number, mes: number) {
        const params = new HttpParams()
            .set('codcli', codcli ?? '')
            .set('periodo', periodo ?? -1)
            .set('mes', mes ?? -1)
        return this.api.get<DashLogisticaResponse[]>(`${urlErp}/orden-compra/emitidas/pendientes-por-visar`, params, API_MESSAGE.SEARCH_DETALLE_PROVISION_OBLIGACIONES).pipe(
            map((response: DashLogisticaResponse[]) => response.map(data => ({
                ...data,
                comprobante: `${data.series}-${data.numdoc}`,
                razonsocial: data.razonc,
                moneda: data.tipmon,
                codcpag: data.codpag,
                condicionpago: data.despagven
            })))
        )
    }

    findOcPorAprobar(codcli: string, periodo: number, mes: number) {
        const params = new HttpParams()
            .set('codcli', codcli ?? '')
            .set('periodo', periodo ?? -1)
            .set('mes', mes ?? -1)
            .set('clase', -1)
        return this.api.get<DashLogisticaResponse[]>(`${urlErp}/orden-compra/visadas/pendientes-por-aprobar`, params, API_MESSAGE.SEARCH_DETALLE_PROVISION_OBLIGACIONES).pipe(
            map((response: DashLogisticaResponse[]) => response.map(data => ({
                ...data,
                comprobante: `${data.series}-${data.numdoc}`,
                razonsocial: data.razonc,
                moneda: data.tipmon,
                codcpag: data.codpag,
                condicionpago: data.despagven
            })))
        )
    }

    findOcPorPagar(codcli: string, periodo: number, mes: number) {
        const params = new HttpParams()
            .set('codcli', codcli ?? '')
            .set('periodo', periodo ?? -1)
            .set('mes', mes ?? -1)
        return this.api.get<DashLogisticaResponse[]>(`${urlErp}/cotizacion/ord-de-compra-pendientes-de-anticipo-pago`, params, API_MESSAGE.SEARCH_DETALLE_PROVISION_OBLIGACIONES).pipe(
            map((response: DashLogisticaResponse[]) => response.map(data => ({
                ...data,
                comprobante: `${data.series}-${data.numdoc}`,
                razonsocial: data.razonc,
                moneda: data.tipmon,
                codcpag: data.codpag,
                condicionpago: data.despagven
            })))
        )
    }

    findOcSinRegistroCompras(codcli: string, periodo: number, mes: number) {
        const params = new HttpParams()
            .set('codcli', codcli ?? '')
            .set('periodo', periodo ?? -1)
            .set('mes', mes ?? -1)
        return this.api.get<DashLogisticaResponse[]>(`${urlErp}/cotizacion/ordenes-compra-aprobadas_pendientes-de-contabilizar`, params, API_MESSAGE.SEARCH_DETALLE_PROVISION_OBLIGACIONES).pipe(
            map((response: DashLogisticaResponse[]) => response.map(data => ({
                ...data,
                comprobante: `${data.series}-${data.numdoc}`,
                razonsocial: data.razonc,
                moneda: data.tipmon,
                codcpag: data.codpag,
                condicionpago: data.despagven
            })))
        )
    }
}