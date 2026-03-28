import { Component, computed, inject, input, signal } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ButtonComponent, CellRendered, configModal, DropdownMenuComponent, DropdownOption, handleEmptyResult, handleModal, handleResourceV2, handleSuccessResult, MdGenericoComponent, TABLE_EVENTS, TableUltimateComponent, ToastService } from 'ng-components-tsi';
import { renderActivoPredeterminado } from '@shared/utils/general/render-table';
import { TransportistaResponse } from '@transportista/models/transportista-response.model';
import { TransportistaService } from '@transportista/data-access/transportista.service';
import { dataTableMantenimientoTransportista } from '@archivos/transportista/utils/datatable';
import { MdRegisterTransportistaComponent } from '../md-register-transportista/md-register-transportista.component';
import { ModalsArchivosService } from '@archivos/shared/data-access/modals-archivos.service';
import { AuditoriaTypes } from '@archivos/shared/models/auditoria-type';

@Component({
  selector: 'app-md-mantenimiento-transportista',
  imports: [MdGenericoComponent, ButtonComponent, TableUltimateComponent, DropdownMenuComponent],
  templateUrl: './md-mantenimiento-transportista.component.html'
})

export class MdMantenimientoTransportistaComponent {

  private readonly transportistaService = inject(TransportistaService)

  private readonly modalService = inject(NgbModal)
  private readonly modalsArchivosService = inject(ModalsArchivosService)
  private readonly toast = inject(ToastService)

  isModal = input<boolean>(true)
  title = 'Mantenimiento de transportistas'
  titleTabla = 'Transportista'

  rxTransportista = handleResourceV2(() => this.findAll())

  dataList = signal<TransportistaResponse[]>([])
  tableHeader = dataTableMantenimientoTransportista
  condicionesCeldas: CellRendered[] = [renderActivoPredeterminado]

  altoContainer = computed(() => this.isModal() ? 320 : 209)
  haveData = computed(() => this.dataList().length > 0)

  optionsDropdown(row: TransportistaResponse): DropdownOption[] {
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

  findAll() {
    this.transportistaService.findTransportista().subscribe({
      next: (res) => handleSuccessResult(this.dataList, null, res, true, this.tableHeader),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    if (usecase == TABLE_EVENTS.RIGHT_CLICK) {
      this.openRegister(data)
    }
  }

  openRegister(row?: TransportistaResponse) {
    const modalRef = this.modalService.open(MdRegisterTransportistaComponent, configModal())
    if (row) {
      modalRef.componentInstance.codtra.set(row.codtra)
    }
    handleModal(modalRef, (data) => this.findAll())
  }

  openAuditoria(row?: TransportistaResponse) {
    this.modalsArchivosService.openAuditoria(AuditoriaTypes.TRANSPORTISTA, row)
  }
}
