import { Component, computed, inject, signal } from '@angular/core';
import { handleEmptyResult, MdGenericoComponent, showError, TableUltimateComponent, ToastService, validaMes, validaPeriodoSimple, DropdownOption, DropdownMenuComponent } from "ng-components-tsi";
import { DataHeaderDetalleDashboard, HeaderDetalleDashboardComponent } from "@dashboard/ui/header-detalle-dashboard/header-detalle-dashboard.component";
import { DashboardDetalleService } from '@dashboard/data-access/dashboard-detalle.service';
import { renderEstadoCajaChica, renderNegativo, renderSituacContabilidad } from '@shared/utils/general/render-table';
import { DashRendicionesResponse } from '@dashboard/models/dash-rendiciones-response';
import { DocumentosAdjuntosActionService } from '@shared/data-access/documentos-adjuntos-action.service';
import { CajaChicaActionsService } from '@contabilidad/caja-chica/data-access/caja-chica-actions.service';
import { CajaChicaAprobacionService } from '@contabilidad/caja-chica/data-access/caja-chica-aprobacion.service';
import { ModalsContabilidadService } from '@contabilidad/modals/data-access/modals-contabilidad.service';
import { datatableDashRendiciones } from '@dashboard/utils/datatable';

export const CONSTANTES_DASH_RENDICIONES = {
  'RENDICION_POR_APROBAR': {
    key: 'rendicion_pendiente_aprobacion',
    value: 1
  },
  'CAJACHICA_POR_APROBAR': {
    key: 'cajachica_pendiente_aprobacion',
    value: 2
  },
  'RENDICION_POR_CONTABILIZAR': {
    key: 'rendicion_pendiente_contabilizar',
    value: 3
  },
  'CAJACHICA_POR_CONTABILIZAR': {
    key: 'cajachica_pendiente_contabilizar',
    value: 4
  },
  'RENDICION_POR_PAGAR': {
    key: 'rendicion_pendiente_pago',
    value: 5
  },
  'CAJACHICA_POR_PAGAR': {
    key: 'cajachica_pendiente_pago',
    value: 6
  },
  'RENDICION_EN_REGISTRO': {
    key: 'rendicion_en_registro',
    value: 7
  },
  'RENDICION_POR_CONTABILIZAR_COMPRAS': {
    key: 'rendicion_pendiente_contabilizar_compras',
    value: 8
  },
  'CAJACHICA_EN_SOLICITUD': {
    key: 'cajachica_en_solicitud',
    value: 9
  }
} as const

@Component({
  selector: 'app-md-dash-rendiciones',
  imports: [MdGenericoComponent, HeaderDetalleDashboardComponent, TableUltimateComponent, DropdownMenuComponent],
  templateUrl: './md-dash-rendiciones.component.html'
})

export class MdDashRendicionesComponent {

  private dashboardDetalleService = inject(DashboardDetalleService)
  private cajaChicaActionsService = inject(CajaChicaActionsService)
  private cajaChicaAprobacionService = inject(CajaChicaAprobacionService)

  private readonly adjuntoService = inject(DocumentosAdjuntosActionService)
  private readonly modalsContabilidadService = inject(ModalsContabilidadService)
  private readonly toast = inject(ToastService)

  title = ``
  usecase = signal<string>('')
  sender: DataHeaderDetalleDashboard = {
    periodo: -1,
    mes: -1,
  }

  dataList = signal<DashRendicionesResponse[]>([])
  haveData = computed(() => this.dataList().length > 0)

  tableHeader = computed(() => datatableDashRendiciones(this.usecase()))

  altoContainer = 402

  isRendicion = computed(() => this.usecase().includes('rendicion'))

  condicionesCeldas = computed(() => {
    return [renderSituacContabilidad, renderEstadoCajaChica(this.isRendicion()), renderNegativo(['saldo'])]
  })

  enabledAnular = new Set([CONSTANTES_DASH_RENDICIONES.RENDICION_POR_PAGAR.key, CONSTANTES_DASH_RENDICIONES.CAJACHICA_POR_PAGAR.key])
  enableContabilizado = new Set([CONSTANTES_DASH_RENDICIONES.RENDICION_POR_PAGAR.key, CONSTANTES_DASH_RENDICIONES.CAJACHICA_POR_PAGAR.key])

  ngOnInit() {
    this.findAll()
  }

  optionsDropdown = (row: DashRendicionesResponse): DropdownOption[] => [
    {
      icon: 'anular',
      text: 'Anular',
      condition: !this.enabledAnular.has(this.usecase() as any),
      action: () => this.anularDescontabilizar(row.tipo, row.docume, 2)
    },
    {
      icon: 'enviarSunat',
      text: 'Listo para registrar',
      condition: this.usecase() == CONSTANTES_DASH_RENDICIONES.CAJACHICA_EN_SOLICITUD.key,
      action: () => this.markInRendicion(row.tipo, row.docume)
    },
    {
      icon: 'aprobar',
      text: 'Aprobar / Desaprobar',
      condition: this.usecase() == CONSTANTES_DASH_RENDICIONES.CAJACHICA_POR_APROBAR.key,
      action: () => this.cajaChicaAprobacionService.aprobarCajaChica(row.tipo, row.docume, () => this.findAll())
    },
    {
      icon: 'marcar',
      text: 'Contabilizar',
      condition: this.usecase() == CONSTANTES_DASH_RENDICIONES.CAJACHICA_POR_CONTABILIZAR.key,
      action: () => this.account(row.tipo, row.docume)
    },
    {
      icon: 'imprimir',
      text: 'Imprimir asiento contabilizado',
      condition: this.enableContabilizado.has(this.usecase() as any),
      action: () => this.cajaChicaActionsService.impresionesAsiento(row.libro, row.periodo, row.mes, row.asiento, row.tipo, row.docume, 1)
    },
    {
      icon: 'imprimir',
      text: row.tipo == 605 ? 'Imprimir rendición' : 'Imprimir caja chica',
      action: () => this.cajaChicaActionsService.impresionesAsiento(row.libro, row.periodo, row.mes, row.asiento, row.tipo, row.docume, 2)
    },
    {
      icon: 'trazabilidad',
      text: 'Historial de aprobación',
      action: () => this.cajaChicaAprobacionService.openHistorialAprobacionModal(row.tipo, row.docume)
    },
    {
      icon: 'trazabilidad',
      text: 'Ver detalle de documento',
      action: () => this.modalsContabilidadService.openDetailCajaChica(`${row.tipo}-${row.docume}`)
    },
    {
      icon: 'trazabilidad',
      text: 'Documentos adjuntos',
      action: () => this.adjuntoService.openAdjuntosCompr010(row.tipo, row.docume)
    }
  ]

  validate() {
    const { periodo, mes } = this.sender
    const tipo = this.getValueByKey(this.usecase())
    if (!tipo) return showError(this.toast, 'No se ha definido el tipo de consulta')
    if (periodo != -1 && !validaPeriodoSimple(periodo)) return showError(this.toast, 'Periodo no válido')
    if (mes != -1 && validaMes(mes)) return showError(this.toast, 'Mes no válido')
    return true
  }

  findAll() {
    if (!this.validate()) return
    const { periodo, mes } = this.sender
    const tipo = this.getValueByKey(this.usecase())
    this.dashboardDetalleService.findAllRendiciones(periodo, mes, tipo).subscribe({
      next: (res) => this.dataList.set(res),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  async anularDescontabilizar(tipo: number, docume: number, usecase: 1 | 2) {
    const result = await this.cajaChicaActionsService.anularDescontabilizar(tipo, docume, usecase)
    if (!result) return
    this.toast.success('Éxito', 'Se realizó la acción correctamente.')
    this.findAll()
  }

  async markInRendicion(tipo: number, docume: number) {
    const result = await this.cajaChicaActionsService.markInRendicion(tipo, docume)
    if (!result) return
    this.toast.success('Éxito', 'Se ha pasado a "En rendición" la caja chica correctamente.')
    this.findAll()
  }

  async account(tipo: number, docume: number) {
    const responseApprove = await this.cajaChicaActionsService.canAccount(tipo, docume)
    if (!responseApprove.ok) {
      this.toast.error('Error', responseApprove.message)
      return
    }
    const modal = await this.modalsContabilidadService.openContabilizarCajaChica(null, responseApprove.result)
    if (!modal) return
    this.findAll()
  }

  getValueByKey(key: string): number | undefined {
    const found = Object.values(CONSTANTES_DASH_RENDICIONES).find((obj) => obj.key == key)
    return found?.value
  }
}
