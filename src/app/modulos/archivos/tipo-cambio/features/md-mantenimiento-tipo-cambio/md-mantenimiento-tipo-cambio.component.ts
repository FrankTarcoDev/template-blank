import { Component, computed, inject, input, signal } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ButtonComponent, configModal, DropdownMenuComponent, DropdownOption, handleEmptyResult, handleModal, handleResourceV2, handleSuccessResult, InputComponent, MdGenericoComponent, TABLE_EVENTS, TableUltimateComponent, ToastService } from 'ng-components-tsi';
import { TipoCambioService } from '@archivos/tipo-cambio/data-access/tipo-cambio.service';
import { RecursosService } from '@shared/data-access/recursos.service';
import { TipoCambioListResponse } from '@archivos/tipo-cambio/models/tipo-cambio-response.model';
import { datatableTipoCambio } from '@archivos/tipo-cambio/utils/data-table';
import { MdRegisterTipoCambioComponent } from '../md-register-tipo-cambio/md-register-tipo-cambio.component';
import { MdImprimirComponent } from '../md-imprimir/md-imprimir.component';
import { ModalsArchivosService } from '@archivos/shared/data-access/modals-archivos.service';
import { AuditoriaTypes } from '@archivos/shared/models/auditoria-type';

@Component({
  selector: 'app-md-mantenimiento-tipo-cambio',
  imports: [MdGenericoComponent, ButtonComponent, InputComponent, TableUltimateComponent, DropdownMenuComponent],
  templateUrl: './md-mantenimiento-tipo-cambio.component.html'
})
export class MdMantenimientoTipoCambioComponent {

  private tipoCambioService = inject(TipoCambioService)

  private readonly modalService = inject(NgbModal)
  private readonly modalsArchivosService = inject(ModalsArchivosService)
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)

  isModal = input<boolean>(true)

  title = 'Mantenimiento de tipo de cambio'
  titleTabla = 'Tipo de cambio'

  wlabel = 50

  rxTipoCambio = handleResourceV2(() => this.findAll())

  fechadesde = this.recursos.getPrimerDiaMesActual()
  fechahasta = this.recursos.getFechaActual()
  moneda = 'USD'
  hmoneda = 'PEN'

  dataList = signal<TipoCambioListResponse[]>([])
  tableHeader = datatableTipoCambio
  altoContainer = computed(() => this.isModal() ? 350 : 248)

  optionsDropdown(row: TipoCambioListResponse): DropdownOption[] {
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
    this.tipoCambioService.findAll(this.fechadesde, this.fechahasta, this.moneda, this.hmoneda).subscribe({
      next: (res) => handleSuccessResult(this.dataList, null, res, true, this.tableHeader),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    if (usecase == TABLE_EVENTS.RIGHT_CLICK) {
      this.openRegister(data)
    }
  }

  openRegister(row?: TipoCambioListResponse) {
    const modalRef = this.modalService.open(MdRegisterTipoCambioComponent, configModal('md'))
    if (row) {
      modalRef.componentInstance.item.set(row)
    }
    handleModal(modalRef, (data) => this.findAll())
  }

  openAuditoria(row?: TipoCambioListResponse) {
    this.modalsArchivosService.openAuditoria(AuditoriaTypes.TIPO_CAMBIO, row)
  }

  openImprimir() {
    this.modalService.open(MdImprimirComponent, configModal('xs'))
  }
}