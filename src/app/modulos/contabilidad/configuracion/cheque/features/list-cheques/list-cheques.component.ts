import { Component, computed, inject, signal } from '@angular/core';
import { TbancosService } from '@configuracion/tbancos/data-access/tbancos.service';
import { AlertConfirmationService, AlertErrorService, ButtonComponent, configModal, DropdownOption, handleErrorsApi, handleModal, handleResource, InputComponent, TableUltimateComponent, ToastService, DropdownMenuComponent, AlertaComponent, TABLE_EVENTS } from 'ng-components-tsi';
import { ChequeService } from '@contabilidad-configuracion-cheque/data-access/cheque.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { datatableCheques } from '@contabilidad-configuracion-cheque/utils/datatable';
import { Cheque } from '@contabilidad-configuracion-cheque/models/cheque.model';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { configInputsCheques } from '@contabilidad-configuracion-cheque/utils/inputs';
import { generarHTMLAlerta } from 'shared-tsi';
import { OperacionesService } from '@contabilidad/configuracion/operaciones/data-access/operaciones.service';
import { Operacion } from '@contabilidad/configuracion/operaciones/models/operacion.model';
import { ModalsArchivosService } from '@archivos/shared/data-access/modals-archivos.service';
import { AuditoriaTypes } from '@archivos/shared/models/auditoria-type';

@Component({
  selector: 'app-list-cheques',
  imports: [ButtonComponent, InputComponent, TableUltimateComponent, DropdownMenuComponent, AlertaComponent],
  templateUrl: './list-cheques.component.html',
  styles: ``,
  animations: [fadeInOut]
})
export default class ListChequesComponent {

  private modalsArchivosService = inject(ModalsArchivosService)
  private readonly operacionesService = inject(OperacionesService)
  private chequeService = inject(ChequeService)
  private readonly modalService = inject(NgbModal)
  private readonly alertError = inject(AlertErrorService)
  private readonly alertConfirm = inject(AlertConfirmationService)
  private readonly toast = inject(ToastService)

  rxBanco = handleResource(() => this.operacionesService.findAll(11))
  lstBancos = computed<Operacion[]>(() => this.rxBanco.value() ?? [])
  codban = signal<number>(-1)
  correlativo: string = ''
  tableHeader = datatableCheques
  rxLista = handleResource(() => this.chequeService.findAll(this.codban(), null, this.correlativo), this.codban)
  dataList = computed(() => this.rxLista.value() ?? [])
  haveData = computed(() => this.dataList().length > 0)

  disabledCorrelativo = computed(() => this.codban() == -1)

  textAlerta = `Unicamente se consideran las operaciones configuradas con la <b>clase 11 - Generar cheques</b>`

  opcionesDropdown(row: Cheque): DropdownOption[] {
    return [
      {
        text: 'Detalle',
        icon: 'lista', action:
          () => this.detalleCheque(row)
      },
      {
        text: 'Eliminar',
        icon: 'eliminar',
        action: () => this.deleteItem(row)
      },
      {
        icon: 'trazabilidad',
        text: 'Historial auditoria',
        action: () => this.openAuditoria(row)
      }
    ]
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    if (usecase == TABLE_EVENTS.RIGHT_CLICK) {
      this.detalleCheque(data)
    }
  }

  change = () => this.correlativo = ''

  async detalleCheque(item: Cheque) {
    const { MdDetalleChequeComponent } = await import('@contabilidad-configuracion-cheque/features/md-detalle-cheque/md-detalle-cheque.component')
    const _modalRef = this.modalService.open(MdDetalleChequeComponent, configModal('lg'))
    _modalRef.componentInstance.data = item
  }

  async openRegister() {
    const { MdRegistroGenericoComponent } = await import('@shared/modals/general/features/md-registro-generico/md-registro-generico.component')
    const _modalRef = this.modalService.open(MdRegistroGenericoComponent, configModal('md'))
    _modalRef.componentInstance.nameMantenimiento = 'cheque'
    _modalRef.componentInstance.inputs = configInputsCheques(this.lstBancos())
    handleModal(_modalRef, (result: Cheque) => this.modalResolver(result))
  }

  modalResolver(data: Cheque) {
    this.chequeService.save(data).subscribe({
      next: () => this.successApiResolver('guardó'),
      error: (err) => handleErrorsApi(err, this.alertError)
    })
  }

  async deleteItem(item: Cheque) {
    const message = generarHTMLAlerta('Cheque', `${item.codban} ${item.serie}`)
    const confirm = await this.alertConfirm.mostrarModalConfirmacion({ showTextarea: false, texto: message })
    if (!confirm) return
    this.deleteApi(item)
  }

  deleteApi(item: Cheque) {
    this.chequeService.delete(item.codban, item.serie).subscribe({
      next: () => this.successApiResolver('eliminó'),
      error: (err) => handleErrorsApi(err, this.alertError)
    })
  }

  successApiResolver(action: string) {
    this.toast.success('Exito', `Se ${action} correctamente`)
    this.rxLista.reload()
  }



  openAuditoria(row?: Cheque) {
    this.modalsArchivosService.openAuditoria(AuditoriaTypes.CHEQUES, row)
  }

}
