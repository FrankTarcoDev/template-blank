import { Component, computed, inject, input, model } from '@angular/core';
import { AlertConfirmationService, AlertErrorService, ButtonComponent, CellRendered, configModal, handleErrorsApi, handleModal, handleResource, TABLE_EVENTS, TableAdvanceComponent, ToastService } from 'ng-components-tsi';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { renderActivoPredeterminado } from '@shared/utils/general/render-table';
import { DETALLE_PLAN_CUENTAS, mapKeyTablePlanCuentas, mapTableHeaderPlancuentas } from '@plan-cuentas/utils/constantes';
import { ClasesGenericasService } from '@configuracion/clases-genericas/data-access/clases-genericas.service';
import { EMPTY } from 'rxjs';
import { PlanCuentasDetalleService } from '@plan-cuentas/data-access/plan-cuentas-detalle.service';
import { FORM_CUENTA_ALTERNATIVA_PLAN_CUENTAS } from '@archivos/plan-cuentas/utils/configuracion-detalle';
import { openCrudModal } from '@archivos/shared/helpers/open-crud-modal';
import { fadeInOut } from '@directive/animaciones/fade-animation';

@Component({
  selector: 'app-tab-plan-cuentas-table',
  imports: [ButtonComponent, TableAdvanceComponent],
  templateUrl: './tab-plan-cuentas-table.component.html',
  animations:[fadeInOut]
})

export class TabPlanCuentasTableComponent {

  private planCuentasDetalleService = inject(PlanCuentasDetalleService)

  private readonly clasesGenericasService = inject(ClasesGenericasService)
  private readonly modalService = inject(NgbModal)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly toast = inject(ToastService)
  private readonly alertErrorService = inject(AlertErrorService)

  isUpdate = input<boolean>(false)

  data = model<any[]>([])
  haveData = computed(() => (this.data() ?? []).length > 0)

  cuenta = input<string>()

  rxClasesGenericas = handleResource(() => this.findAllClases())
  lstClasesGenericas = computed(() => this.rxClasesGenericas.value() ?? [])

  key = input<DETALLE_PLAN_CUENTAS>(DETALLE_PLAN_CUENTAS.CLASES)
  keyIdentity = computed(() => mapKeyTablePlanCuentas[this.key()])
  tableHeader = computed(() => mapTableHeaderPlancuentas[this.key()])

  condicionesCeldas: CellRendered[] = [renderActivoPredeterminado]

  findAllClases() {
    return this.key() != DETALLE_PLAN_CUENTAS.CLASES ? EMPTY : this.clasesGenericasService.findAllForPlanCuentas()
  }

  private readonly mapUpdate = {
    [DETALLE_PLAN_CUENTAS.CLASES]: (data?: any) => this.openClases(data),
    [DETALLE_PLAN_CUENTAS.CUENTA_ALTERNATIVA]: (data?: any) => this.openGenericoCuentaAlternativa(data)
  }

  private readonly apiEliminar = {
    [DETALLE_PLAN_CUENTAS.CLASES]: (cuenta: string, codigo: any) => this.planCuentasDetalleService.deleteClase(cuenta, codigo),
    [DETALLE_PLAN_CUENTAS.CUENTA_ALTERNATIVA]: (cuenta: string, codigo: any) => this.planCuentasDetalleService.deleteCuentaAlternativa(cuenta, 1, codigo)
  }

  private readonly filtrosDelete = {
    [DETALLE_PLAN_CUENTAS.CLASES]: (codigo: any) => (item) => item.clase !== codigo,
    [DETALLE_PLAN_CUENTAS.CUENTA_ALTERNATIVA]: (codigo: any) => (item) => !(item.clase === 1 && item.codigo === codigo)
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    if (usecase == TABLE_EVENTS.RIGHT_CLICK) {
      this.openRegister(data)
    }
  }

  openRegister(data?: any) {
    this.mapUpdate[this.key()](data)
  }

  async openClases(data?: any) {
    const codigos: number[] = this.data().map(item => item.clase)
    const {MdRegisterClasesPcuentasComponent} = await import('@plan-cuentas/features/md-register-clases-pcuentas/md-register-clases-pcuentas.component')
    const modalRef = this.modalService.open(MdRegisterClasesPcuentasComponent, configModal('md'))
    modalRef.componentInstance.dataList = this.lstClasesGenericas()
    modalRef.componentInstance.codigosAsignados = codigos
    if (data) {
      modalRef.componentInstance.isUpdate = true
      modalRef.componentInstance.sender.set(data)
    }
    handleModal(modalRef, (result) => this.processClase(result))
  }

  async openGenericoCuentaAlternativa(data?: any) {
    const {MdRegistroGenericoComponent} = await import('@shared/modals/general/features/md-registro-generico/md-registro-generico.component')
    openCrudModal<any>({
      component: MdRegistroGenericoComponent, data,
      init: (instance) => {
        instance.inputs = FORM_CUENTA_ALTERNATIVA_PLAN_CUENTAS
        instance.nameMantenimiento = 'cuenta alternativa'
        instance.sender.clase = 1
        instance.sender.claseDesc = 'CUENTA ALTERNATIVA'
        if (data) {
          instance.inputs = FORM_CUENTA_ALTERNATIVA_PLAN_CUENTAS.map(input => {
            if (input.fieldname == 'codigo') {
              return { ...input, disabled: true }
            }
            return input
          })
        }
      },
      updatePredicate: (i, item) => i.clase == item.clase && i.codigo == item.codigo
    }, this.modalService, this.data)
  }

  processClase(dataModal: any) {
    const { accion, sender } = dataModal
    this.data.update(after =>
      accion == 1
        ? [...after, sender]
        : after.map(i => i.clase == sender.clase ? { ...sender } : i)
    )
  }

  async delete(row: any) {
    const value = row[this.keyIdentity()]
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Está seguro de eliminar el <b>item - ${value}</b>?`,
      showTextarea: false
    })

    if (motivo) {
      this.apiEliminar[this.key()](this.cuenta(), value).subscribe({
        next: () => this.handleSuccesDelete(value),
        error: (err) => handleErrorsApi(err, this.alertErrorService)
      })
    }
  }

  handleSuccesDelete(codigo: string) {
    this.toast.success('Éxito', `Se eliminó correctamente`)
    this.data.update(after =>
      after.filter(this.filtrosDelete[this.key()](codigo))
    )
  }
}
