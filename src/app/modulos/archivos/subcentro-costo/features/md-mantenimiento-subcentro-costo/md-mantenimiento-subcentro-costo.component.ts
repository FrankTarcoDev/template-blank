import { Component, computed, inject, input, signal } from '@angular/core';
import { ButtonComponent, DobleInputComponent, MdGenericoComponent, ToastService, InputComponent, CellRendered, handleSuccessResult, handleEmptyResult, handleModal, configModal, TABLE_EVENTS, TableUltimateComponent } from 'ng-components-tsi';
import { renderMantenimientoSubcentroCosto } from '@shared/utils/general/render-table';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ItemGenerico } from 'shared-tsi';
import { SubcentroCostoService } from '@archivos/subcentro-costo/data-access/subcentro-costo.service';
import { SubcentroCostoResponse } from '@archivos/subcentro-costo/models/subcentro-costo-response.model';
import { dataTableMantenimientoSubcentroCostos } from '@archivos/subcentro-costo/utils/datatable';
import { MdRegisterSubcentroCostoComponent } from '../md-register-subcentro-costo/md-register-subcentro-costo.component';

@Component({
  selector: 'app-md-mantenimiento-subcentro-costo',
  imports: [MdGenericoComponent, ButtonComponent, InputComponent, DobleInputComponent, TableUltimateComponent],
  templateUrl: './md-mantenimiento-subcentro-costo.component.html'
})

export class MdMantenimientoSubcentroCostoComponent {

  private subcentroCostoService = inject(SubcentroCostoService)

  private readonly modalService = inject(NgbModal)
  private readonly toast = inject(ToastService)

  isModal = input<boolean>(true)

  title = 'Mantenimiento de subcentro de costos'
  titleTabla = 'Subcentro de costo'

  padding = 'pb-2'
  wlabel = 160

  tipoList: ItemGenerico[] = [
    { codigo: 'E', descri: 'Empleados' },
    { codigo: 'O', descri: 'Obreros' },
    { codigo: 'P', descri: 'Otros' }
  ]

  tipcli: string = 'E'
  codcli: string = ''
  razonc: string = ''

  dataList = signal<SubcentroCostoResponse[]>([])
  tableHeader = dataTableMantenimientoSubcentroCostos
  condicionesCeldas: CellRendered[] = [renderMantenimientoSubcentroCosto]

  altoContainer = computed(() => this.isModal() ? 373 : 271)
  haveData = computed(() => this.dataList().length > 0)

  actionSubcentroCosto = () => {
    this.subcentroCostoService.findSubcentro(this.tipcli, this.codcli, this.razonc).subscribe({
      next: (res) => handleSuccessResult(this.dataList, null, res, true, this.tableHeader),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    if (usecase == TABLE_EVENTS.RIGHT_CLICK) {
      this.openRegister(data)
    }
  }

  openRegister(row?: SubcentroCostoResponse) {
    const modalRef = this.modalService.open(MdRegisterSubcentroCostoComponent, configModal())
    modalRef.componentInstance.tipoList.set(this.tipoList)
    if (row) {
      modalRef.componentInstance.tipcli.set(row.tipcli)
      modalRef.componentInstance.codcli.set(row.codcli)
    } else {
      modalRef.componentInstance.tipcli.set(this.tipcli)
    }
    handleModal(modalRef, (data) => this.handleResultModal(data))
  }

  handleResultModal(data: any) {
    const { accion, tipcli, codcli } = data
    if (accion == 1) {
      this.openRegister({ tipcli, codcli })
    } else {
      this.actionSubcentroCosto()
    }
  }
}

