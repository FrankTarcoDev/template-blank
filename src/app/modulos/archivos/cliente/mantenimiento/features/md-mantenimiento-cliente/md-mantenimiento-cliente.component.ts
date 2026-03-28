import { Component, computed, inject, input, signal } from '@angular/core';
import { MdGenericoComponent, ButtonComponent, DobleInputComponent, DropdownMenuComponent, ToastService, DropdownOption, handleEmptyResult, handleSuccessResult, TABLE_EVENTS, TableUltimateComponent } from "ng-components-tsi";
import { ClienteService } from '@cliente/mantenimiento/data-access/cliente.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { getTableHeaderCliente } from '@cliente/mantenimiento/utils/datatable-mantenimiento';
import { Cliente } from '@cliente/mantenimiento/models/cliente.model';
import { renderMantenimientoCliente } from '@shared/utils/general/render-table';
import { getKeyMantenimiento, getTitleMantenimiento, getTitleMobileMantenimiento } from '@cliente/mantenimiento/utils/constantes-mantenimiento-cliente';
import { ModalsArchivosService } from '@archivos/shared/data-access/modals-archivos.service';
import { ARCHIVOS_TYPE } from '@archivos/shared/utils/constantes-mantenimientos';

@Component({
  selector: 'app-md-mantenimiento-cliente',
  imports: [MdGenericoComponent, ButtonComponent, DobleInputComponent, TableUltimateComponent, DropdownMenuComponent],
  templateUrl: './md-mantenimiento-cliente.component.html'
})

export class MdMantenimientoClienteComponent {

  private clienteService = inject(ClienteService)

  private readonly modalService = inject(NgbModal)
  private readonly modalsArchivosService = inject(ModalsArchivosService)
  private readonly toast = inject(ToastService)

  isModal = input<boolean>(true)

  mantenimiento = input<ARCHIVOS_TYPE>(ARCHIVOS_TYPE.CLIENTE)
  mantenimientoSignal = signal<ARCHIVOS_TYPE>(ARCHIVOS_TYPE.CLIENTE)
  mantenimientoFinal = computed(() => this.isModal() ? this.mantenimientoSignal() : this.mantenimiento())

  title = computed(() => getTitleMantenimiento(this.mantenimientoFinal()))
  keyMobile = computed(() => getKeyMantenimiento(this.mantenimientoFinal()))
  titleMobile = computed(() => getTitleMobileMantenimiento(this.mantenimientoFinal()))

  padding = 'pb-2'
  wlabel = 160

  codcli: string = ''
  razonc: string = ''

  dataList = signal<Cliente[]>([])
  tableHeader = computed(() => getTableHeaderCliente(this.mantenimientoFinal()))
  condicionCeldas = [renderMantenimientoCliente]
  altoContainer = computed(() => this.isModal() ? 342 : 240)
  haveData = computed(() => this.dataList().length > 0)

  optionsDropdown(row: Cliente): DropdownOption[] {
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

  actionClientes = () => {
    this.clienteService.findCliente(this.mantenimientoFinal(), this.codcli, this.razonc).subscribe({
      next: (res) => handleSuccessResult(this.dataList, null, res, true, this.tableHeader()),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    if (usecase == TABLE_EVENTS.RIGHT_CLICK) {
      this.openRegister(data)
    }
  }

  async openRegister(data?: Cliente) {
    const { MdConsultaClienteComponent } = await import('@cliente/mantenimiento/features/md-consulta-cliente/md-consulta-cliente.component')
    const { MdConsultaProveedorComponent } = await import('@proveedor/features/md-consulta-proveedor/md-consulta-proveedor.component')

    const componenteModal = {
      [ARCHIVOS_TYPE.CLIENTE]: MdConsultaClienteComponent,
      [ARCHIVOS_TYPE.PROVEEDOR]: MdConsultaProveedorComponent
    }

    const _modalRef = this.modalService.open(componenteModal[this.mantenimientoFinal()], { size: 'xl', backdrop: 'static', keyboard: false })
    if (!data) {
      _modalRef.componentInstance.isRegister.set(true)
    } else {
      _modalRef.componentInstance.isUpdate.set(true)
      _modalRef.componentInstance.clienteSignal.set(data[this.keyMobile()])
    }
    _modalRef.componentInstance.disabledConsulta = false
    _modalRef.result.then(result => {
      if (result) {
        this.actionClientes()
      }
    }, () => { })
  }

  openAuditoria(row?: Cliente) {
    this.modalsArchivosService.openAuditoria(this.mantenimientoFinal() as number, row)
  }
}
