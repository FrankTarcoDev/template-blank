
import { Component, computed, inject } from '@angular/core';
import { ButtonComponent, ToastService, TableAdvanceOptimizadaComponent, handleResource, HeaderComponent, AlertConfirmationService, handleErrorsApi, AlertErrorService, CellRendered, DropdownMenuComponent, DropdownOption, configModal, handleModal, TABLE_EVENTS } from 'ng-components-tsi';
import { KanbanService } from '../../data-access/kanban.service';
import { dataTableKanban } from '../../utils/datatable';
import { renderActivoPredeterminado } from '@shared/utils/general/render-table';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ImpresionesArchivosService } from '@archivos/shared/data-access/impresiones-archivos.service';
import { MdRegisterKanbanComponent } from '../md-register-kanban/md-register-kanban.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-list-kanban',
  imports: [ButtonComponent, HeaderComponent, TableAdvanceOptimizadaComponent, DropdownMenuComponent],
  templateUrl: './list-kanban.component.html'
})

export default class ListKanbanComponent {

  private kanbanService = inject(KanbanService)

  private readonly impresionesArchivosService = inject(ImpresionesArchivosService)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly modalService = inject(NgbModal)
  private readonly toast = inject(ToastService)
  private readonly router = inject(Router)

  title = 'Kanban'
  titleTabla = 'Kanban'

  rxKanban = handleResource(() => this.kanbanService.findAll())
  lstKanban = computed(() => this.rxKanban.value() ?? [])
  haveData = computed(() => this.lstKanban().length > 0)

  tableHeader = dataTableKanban
  condicionesCeldas: CellRendered[] = [renderActivoPredeterminado]

  altoContainer = 190

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    if (usecase == TABLE_EVENTS.RIGHT_CLICK) this.openRegister(data)
  }

  optionsDropdown(row: any): DropdownOption[] {
    return [
      {
        icon: 'lista',
        text: 'Detalle',
        action: () => this.router.navigate(['archivos', 'kanban-detalle'], { queryParams: { codkan: row.codkan } })
      },
      {
        icon: 'imprimir',
        text: 'Imprimir detalle',
        action: () => this.impresionesArchivosService.printDetalleKanbanPDF(row.codkan, row.deskan, row.tipinv, row.dtipinv, row.codalm, row.desalm)
      },
      {
        icon: 'imprimir',
        text: 'Imprimir pedido',
        action: () => this.impresionesArchivosService.printPedidoKanbanPDF(row.codkan, row.deskan, row.tipinv, row.dtipinv, row.codalm, row.desalm)
      },
      {
        icon: 'editar',
        text: 'Modificar',
        action: () => this.openRegister(row)
      },
      {
        icon: 'eliminar',
        text: 'Eliminar',
        action: () => this.delete(row)
      }
    ]
  }

  openRegister(row?: any) {
    const _modalRef = this.modalService.open(MdRegisterKanbanComponent, configModal('md'))
    const isUpdate = !!row
    _modalRef.componentInstance.dataEdit = row
    _modalRef.componentInstance.isUpdate.set(isUpdate)
    handleModal(_modalRef, (result: any) => this.save(result, isUpdate))
  }

  save(data: any[], isUpdate?: boolean) {
    const action = isUpdate ? this.kanbanService.update(data) : this.kanbanService.save(data)
    action.subscribe({
      next: () => {
        this.toast.success('Éxito', `${isUpdate ? 'Se modificó' : 'Se registró'} correctamente.`)
        this.rxKanban.reload()
      },
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }

  async delete(row: any) {
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Está seguro de eliminar el registro?`,
      showTextarea: false
    })
    if (!motivo) return
    this.kanbanService.delete(row.codkan, row.tipinv, row.codalm).subscribe({
      next: () => {
        this.toast.success('Éxito', `Se eliminó correctamente.`)
        this.rxKanban.reload()
      },
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }
}