import { Component, computed, inject, input, signal } from '@angular/core';
import { PlanCuentasService } from '@plan-cuentas/data-access/plan-cuentas.service';
import { PlanCuentas } from '@plan-cuentas/models/plan-cuentas-model';
import { datatableConsultaPlanCuentas } from '@plan-cuentas/utils/datatable';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DobleInputComponent, MdGenericoComponent, ToastService, ButtonComponent, DropdownMenuComponent, DropdownOption, handleSuccessResult, handleEmptyResult, CheckBoxComponent, handleModal, configModal, TABLE_EVENTS, TableUltimateComponent } from 'ng-components-tsi';
import { renderMantenimientoPlanCuentas } from '@shared/utils/general/render-table';
import { ModalsArchivosService } from '@archivos/shared/data-access/modals-archivos.service';
import { AuditoriaTypes } from '@archivos/shared/models/auditoria-type';

@Component({
  selector: 'app-md-mantenimiento-plan-cuentas',
  imports: [MdGenericoComponent, DobleInputComponent, ButtonComponent, TableUltimateComponent, DropdownMenuComponent, CheckBoxComponent],
  templateUrl: './md-mantenimiento-plan-cuentas.component.html'
})

export class MdMantenimientoPlanCuentasComponent {

  private planCuentasService = inject(PlanCuentasService)

  private readonly modalService = inject(NgbModal)
  private readonly modalsArchivosService = inject(ModalsArchivosService)
  private readonly toast = inject(ToastService)

  isModal = input<boolean>(true)

  title = 'Mantenimiento de plan de cuentas'
  keyMobile = ['cuenta']
  titleMobile = 'Cuenta'

  padding = 'pb-2'
  wlabel = 160

  cuenta: string = ''
  nombre: string = ''
  inputable: boolean = true

  disabled = signal<boolean>(false)

  dataList = signal<PlanCuentas[]>([])
  tableHeader = datatableConsultaPlanCuentas
  condicionCeldas = [renderMantenimientoPlanCuentas]
  altoContainer = computed(() => this.isModal() ? 342 : 240)
  haveData = computed(() => this.dataList().length > 0)

  optionsDropdown(row: PlanCuentas): DropdownOption[] {
    return [
      {
        icon: 'editar',
        text: 'Modificar',
        action: () => this.openRegister(row)
      },
      {
        icon: 'trazabilidad',
        text: 'Historial auditoria',
        action: () => this.openAuditoria(row)
      }
    ]
  }

  actionPlanCuentas = () => {
    this.planCuentasService.findAll(this.cuenta, this.nombre, null, this.inputable).subscribe({
      next: (res) => handleSuccessResult(this.dataList, null, res, true, this.tableHeader),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    if (usecase == TABLE_EVENTS.RIGHT_CLICK) {
      this.openRegister(data)
    }
  }

  async openRegister(data?: PlanCuentas) {
    const { MdRegisterPlanCuentasComponent } = await import('../md-register-plan-cuentas/md-register-plan-cuentas.component')
    const _modalRef = this.modalService.open(MdRegisterPlanCuentasComponent, configModal())
    if (!data) {
      _modalRef.componentInstance.isRegister.set(true)
    } else {
      _modalRef.componentInstance.isUpdate.set(true)
      _modalRef.componentInstance.cuentaSignal.set(data.cuenta)
    }
    _modalRef.componentInstance.disabledConsulta = false
    handleModal(_modalRef, (data) => this.actionPlanCuentas())
  }

  openAuditoria(row?: PlanCuentas) {
    this.modalsArchivosService.openAuditoria(AuditoriaTypes.PLAN_CUENTAS, row)
  }
}
