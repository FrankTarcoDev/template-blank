import { Component, computed, inject, signal } from '@angular/core';
import { CellRendered, handleEmptyResult, MdGenericoComponent, showError, TableUltimateComponent, ToastService, validaMes, validaPeriodoSimple, DropdownOption, DropdownMenuComponent } from "ng-components-tsi";
import { DataHeaderDetalleDashboard, HeaderDetalleDashboardComponent } from "@dashboard/ui/header-detalle-dashboard/header-detalle-dashboard.component";
import { DashProvisionObligacionesResponse } from '@dashboard/models/dash-provision-obligaciones-response';
import { DashboardDetalleService } from '@dashboard/data-access/dashboard-detalle.service';
import { datatableDashProvisionObligaciones } from '@dashboard/utils/datatable';
import { renderEstado, renderSituac } from '@shared/utils/general/render-table';
import { ESTADOS_PLANILLA_PROVISION, SITUACIONES_PLANILLA } from '@shared/utils/general/constantes-cxc';
import { ProvisionObligacionesActionsService } from '@contabilidad/provision-obligaciones/data-access/provision-obligaciones-actions.service';

export const CONSTANTES_DASH_OBLIGACIONES = {
  'POR_APROBAR': {
    key: 'provision_obligaciones_pendientes_aprobacion',
    value: 1
  },
  'POR_CONTABILIZAR': {
    key: 'provision_obligaciones_pendientes_contabilizar',
    value: 2
  },
  'POR_CANCELAR': {
    key: 'provision_obligaciones_pendientes_cancelar',
    value: 3
  }
} as const

@Component({
  selector: 'app-md-dash-provision-obligaciones',
  imports: [MdGenericoComponent, HeaderDetalleDashboardComponent, TableUltimateComponent, DropdownMenuComponent],
  templateUrl: './md-dash-provision-obligaciones.component.html'
})

export class MdDashProvisionObligacionesComponent {

  private dashboardDetalleService = inject(DashboardDetalleService)
  private provisionObligacionesActionsService = inject(ProvisionObligacionesActionsService)

  private readonly toast = inject(ToastService)

  title = ``
  usecase = signal<string>('')
  sender: DataHeaderDetalleDashboard = {
    periodo: -1,
    mes: -1,
  }

  dataList = signal<DashProvisionObligacionesResponse[]>([])
  haveData = computed(() => this.dataList().length > 0)

  tableHeader = computed(() => datatableDashProvisionObligaciones(this.usecase()))

  altoContainer = 402

  condicionesCeldas: CellRendered[] = [renderSituac, renderEstado]

  ngOnInit() {
    this.findAll()
  }

  optionsDropdown = (row: DashProvisionObligacionesResponse): DropdownOption[] => [
    {
      icon: 'aprobar',
      text: 'Aprobar / Desaprobar',
      condition:
        row.situac == SITUACIONES_PLANILLA.EMITIDA &&
        row.situacda == ESTADOS_PLANILLA_PROVISION.EN_ESPERA,
      action: () => this.approve(row)
    },
    {
      icon: 'comentario',
      text: 'Ver detalle aprobación',
      condition: row.situacda == ESTADOS_PLANILLA_PROVISION.APROBADO,
      action: () => this.provisionObligacionesActionsService.approveDetails(row.libro, row.periodo, row.mes, row.secuencia, row.observaprob, row.faprob, row.haprob)
    },
    {
      icon: 'imprimir',
      text: 'Imprimir planilla',
      action: () => this.provisionObligacionesActionsService.print(row.libro, row.periodo, row.mes, row.secuencia)
    },
    {
      icon: 'anular',
      text: 'Anular',
      condition: row.situac != SITUACIONES_PLANILLA.ANULADA,
      action: () => this.anular(row)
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
    this.dashboardDetalleService.findAllProvisiones(periodo, mes, tipo).subscribe({
      next: (res) => this.dataList.set(res),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  async approve(row: DashProvisionObligacionesResponse) {
    const { libro, periodo, mes, secuencia } = row
    const result = await this.provisionObligacionesActionsService.approbe(libro, periodo, mes, secuencia)
    if (!result) return
    this.findAll()
  }

  async anular(row: DashProvisionObligacionesResponse) {
    const { libro, periodo, mes, secuencia, razonc, femisi } = row
    const result = await this.provisionObligacionesActionsService.anular(libro, periodo, mes, secuencia, razonc, femisi)
    if (!result) return
    this.toast.success('Éxito', 'Se anuló correctamente la planilla.')
    this.findAll()
  }

  getValueByKey(key: string): number | undefined {
    const found = Object.values(CONSTANTES_DASH_OBLIGACIONES).find((obj) => obj.key == key)
    return found?.value
  }
}