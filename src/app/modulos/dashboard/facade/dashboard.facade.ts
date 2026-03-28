import { computed, inject, Injectable, signal, Signal } from "@angular/core";
import { DashboardService } from "../data-access/dashboard.service";
import { Observable } from "rxjs";
import { handleResource } from "ng-components-tsi";
import { Dashboard } from "../models/dashboard.model";
import { SesionService } from "core-tsi";

export const ACCESOS_DASHBOARD = {
    "PENDIENTES_ENVIO_SUNAT": 200,
    "PENDIENTES_RENDIR_COMPRAS": 211,
    "SALDOS_PENDIENTES": 201,
    "CONTROL_STOCK": 202,
    "RECORDATORIOS_COMERCIAL": 203,
    "DOCUMENTOS_SIN_RELACION": 100,
    "RECORDATORIOS_DESAPROBADOS": 204,
    "RECORDATORIOS_PLANILLAS_DESAPROBADAS": 205,
    "RECORDATORIOS_LOGISTICA": 206,
    "RECORDATORIOS_CXP": 207,
    "RECORDATORIOS_PROVISION": 208,
    "RECORDATORIOS_CAJAS_RENDICIONES": 209,
    "AVISO_VENCIMIENTO": 210
}

@Injectable()
export class DashboardFacade {

    private dashboardService = inject(DashboardService)

    private readonly sesion = inject(SesionService)

    private mapAPIS = {
        [ACCESOS_DASHBOARD.PENDIENTES_ENVIO_SUNAT]: {
            api: () => this.dashboardService.findAllPendientesSunat(),
            acceso: ACCESOS_DASHBOARD.PENDIENTES_ENVIO_SUNAT,
            title: 'Pendientes Envío a SUNAT'
        },
        [ACCESOS_DASHBOARD.PENDIENTES_RENDIR_COMPRAS]: {
            api: () => this.dashboardService.findAllComprasPendientesRendir(),
            acceso: ACCESOS_DASHBOARD.PENDIENTES_RENDIR_COMPRAS,
            title: 'Pendientes de Rendir ( Compras )'
        },
        [ACCESOS_DASHBOARD.RECORDATORIOS_COMERCIAL]: {
            api: () => this.dashboardService.findAllRecordatorios(),
            acceso: ACCESOS_DASHBOARD.RECORDATORIOS_COMERCIAL,
            title: 'Recordatorios Comercial'
        },
        [ACCESOS_DASHBOARD.RECORDATORIOS_LOGISTICA]: {
            api: () => this.dashboardService.findAllRecordatorios(2),
            acceso: ACCESOS_DASHBOARD.RECORDATORIOS_LOGISTICA,
            title: 'Recordatorios Logística'
        },
        [ACCESOS_DASHBOARD.RECORDATORIOS_CXP]: {
            api: () => this.dashboardService.findAllRecordatoriosCxp(),
            acceso: ACCESOS_DASHBOARD.RECORDATORIOS_CXP,
            title: 'Recordatorios Cuentas por pagar'
        },
        [ACCESOS_DASHBOARD.RECORDATORIOS_PROVISION]: {
            api: () => this.dashboardService.findAllRecordatoriosProvision(),
            acceso: ACCESOS_DASHBOARD.RECORDATORIOS_PROVISION,
            title: 'Recordatorios de Obligación'
        },
        [ACCESOS_DASHBOARD.RECORDATORIOS_CAJAS_RENDICIONES]: {
            api: () => this.dashboardService.findAllRecordatoriosCaja(),
            acceso: ACCESOS_DASHBOARD.RECORDATORIOS_CAJAS_RENDICIONES,
            title: 'Recordatorios de Caja y Rendiciones'
        }
    }

    private accesos = computed(() => this.sesion.getAccesos().filter(acc => acc.codmod == 33))

    private hasAcceso = (acceso: number) => computed(() => {
        const has = this.accesos().some(acc => acc.codacc == acceso)
        return has ? true : null
    })

    private dashboardResource = ({ api, acceso, title }: { api: () => Observable<Dashboard[]>, acceso: number, title: string }) => {
        const hasAccess = this.hasAcceso(acceso)
        const data = handleResource(api, hasAccess)
        const loading = computed(() => data.isLoading())
        const have = computed(() => {
            if (!hasAccess()) return false
            if (data.isLoading()) return true
            return (data.value() ?? []).length > 0
        })
        return {
            rx: data,
            lst: computed(() => data.value() ?? []),
            have: have,
            loading,
            title: title
        }
    }

    rxDocPendientes = this.dashboardResource(this.mapAPIS[ACCESOS_DASHBOARD.PENDIENTES_ENVIO_SUNAT])

    rxDocPendientesCompras = this.dashboardResource(this.mapAPIS[ACCESOS_DASHBOARD.PENDIENTES_RENDIR_COMPRAS])

    rxComercial = this.dashboardResource(this.mapAPIS[ACCESOS_DASHBOARD.RECORDATORIOS_COMERCIAL])

    rxLogistica = this.dashboardResource(this.mapAPIS[ACCESOS_DASHBOARD.RECORDATORIOS_LOGISTICA])

    rxCxp = this.dashboardResource(this.mapAPIS[ACCESOS_DASHBOARD.RECORDATORIOS_CXP])

    rxProvision = this.dashboardResource(this.mapAPIS[ACCESOS_DASHBOARD.RECORDATORIOS_PROVISION])

    rxCajasRendiciones = this.dashboardResource(this.mapAPIS[ACCESOS_DASHBOARD.RECORDATORIOS_CAJAS_RENDICIONES])
}