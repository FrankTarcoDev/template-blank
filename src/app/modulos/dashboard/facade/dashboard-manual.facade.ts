import { computed, inject, Injectable, signal } from "@angular/core";
import { Dashboard } from "../models/dashboard.model";
import { ACCESOS_DASHBOARD } from "./dashboard.facade";
import { SesionService } from "core-tsi";
import { DashboardService } from "../data-access/dashboard.service";
import { FACTORES } from "shared-tsi";

@Injectable()
export class DashboardManualFacade {

    private dashboardService = inject(DashboardService)
    
    private readonly sesion = inject(SesionService)

    private accesos = computed(() => this.sesion.getAccesos().filter(acc => acc.codmod == 33))
    private accesoSignal = (acceso: number) => computed(() => this.accesos().some(acc => acc.codacc == acceso))
    private factorSunat = signal<boolean>(this.sesion.getFactorByKey(FACTORES.definirTipoDeHerencia.key) == 1)

    lstSaldoPendiente = signal<Dashboard[]>([])
    lstDocumentoSinRelacion = signal<Dashboard[]>([])
    lstDocumentoDesaprobados = signal<Dashboard[]>([])
    lstPlanillasDesaprobadas = signal<Dashboard[]>([])
    lstKanbanPendientes = signal<Dashboard[]>([])

    private mapToggle = {
        [ACCESOS_DASHBOARD.SALDOS_PENDIENTES]: {
            api: () => this.dashboardService.findAllSaldoPendiente(),
            signal: this.lstSaldoPendiente,
            loading: signal<boolean>(false),
            have: this.accesoSignal(ACCESOS_DASHBOARD.SALDOS_PENDIENTES),
            title: 'Saldos Pendientes'
        },
        [ACCESOS_DASHBOARD.DOCUMENTOS_SIN_RELACION]: {
            api: () => this.dashboardService.findAllDocumentosSinRelacion(),
            signal: this.lstDocumentoSinRelacion,
            loading: signal<boolean>(false),
            have: this.factorSunat,
            title: 'Recordatorios sin Relación'
        },
        [ACCESOS_DASHBOARD.RECORDATORIOS_DESAPROBADOS]: {
            api: () => this.dashboardService.findAllDocumentosDesaprobados(),
            signal: this.lstDocumentoDesaprobados,
            loading: signal<boolean>(false),
            have: this.accesoSignal(ACCESOS_DASHBOARD.RECORDATORIOS_DESAPROBADOS),
            title: 'Recordatorios Documentos Desaprobados'
        },
        [ACCESOS_DASHBOARD.RECORDATORIOS_PLANILLAS_DESAPROBADAS]: {
            api: () => this.dashboardService.findAllPlanillasDesaprobadas(),
            signal: this.lstPlanillasDesaprobadas,
            loading: signal<boolean>(false),
            have: this.accesoSignal(ACCESOS_DASHBOARD.RECORDATORIOS_PLANILLAS_DESAPROBADAS),
            title: 'Recordatorios Planillas Desaprobadas'
        },
        [ACCESOS_DASHBOARD.CONTROL_STOCK]: {
            api: () => this.dashboardService.findAllKanbanPendientes(),
            signal: this.lstKanbanPendientes,
            loading: signal<boolean>(false),
            have: this.accesoSignal(ACCESOS_DASHBOARD.CONTROL_STOCK),
            title: 'Control de Stock'
        }
    }

    dataSaldosPendientes = this.mapToggle[ACCESOS_DASHBOARD.SALDOS_PENDIENTES]
    dataSinRelacion = this.mapToggle[ACCESOS_DASHBOARD.DOCUMENTOS_SIN_RELACION]
    dataDesaprobados = this.mapToggle[ACCESOS_DASHBOARD.RECORDATORIOS_DESAPROBADOS]
    dataPlanillasDesaprobadas = this.mapToggle[ACCESOS_DASHBOARD.RECORDATORIOS_PLANILLAS_DESAPROBADAS]
    dataControlStock = this.mapToggle[ACCESOS_DASHBOARD.CONTROL_STOCK]

    getDataManual(usecase: number) {
        const data = this.mapToggle[usecase]
        if (!data) return
        const { api, signal, loading } = data
        loading.set(true)
        api().subscribe({
            next: (res) => {
                signal.set(res)
                loading.set(false)
            },
            error: () => {
                signal.set([])
                loading.set(false)
            },
            complete: () => loading.set(false)
        })
    }
}