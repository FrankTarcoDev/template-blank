import { Component, computed, inject, input, signal } from '@angular/core';
import { getKeyMantenimiento, getTitleMantenimiento, getTitleMobileMantenimiento } from '@archivos/cliente/mantenimiento/utils/constantes-mantenimiento-cliente';
import { getTableHeaderCliente } from '@archivos/cliente/mantenimiento/utils/datatable-mantenimiento';
import { ContactoService } from '@archivos/contacto/data-access/contacto.service';
import { Contacto } from '@archivos/contacto/models/contacto.model';
import { ModalsArchivosService } from '@archivos/shared/data-access/modals-archivos.service';
import { AuditoriaTypes } from '@archivos/shared/models/auditoria-type';
import { ARCHIVOS_TYPE } from '@archivos/shared/utils/constantes-mantenimientos';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { renderActivoDinamico } from '@shared/utils/general/render-table';
import { MdGenericoComponent, ButtonComponent, TableUltimateComponent, DropdownMenuComponent, ToastService, DropdownOption, TABLE_EVENTS, handleEmptyResult, configModal, handleModal, handleErrorsApi, AlertErrorService, InputComponent } from "ng-components-tsi";
import { firstValueFrom } from 'rxjs';
import { to } from 'shared-tsi';

@Component({
  selector: 'app-md-mantenimiento-contacto',
  imports: [MdGenericoComponent, ButtonComponent, TableUltimateComponent, DropdownMenuComponent, InputComponent],
  templateUrl: './md-mantenimiento-contacto.component.html',
})

export class MdMantenimientoContactoComponent {

  private service = inject(ContactoService)

  private readonly modalService = inject(NgbModal)
  private readonly modalsArchivosService = inject(ModalsArchivosService)
  private readonly alertError = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  isModal = input<boolean>(true)
  textAlerta = `La consulta muestra los 1000 primeros registros.`
  title = computed(() => getTitleMantenimiento(ARCHIVOS_TYPE.CONTACTOS))
  keyMobile = computed(() => getKeyMantenimiento(ARCHIVOS_TYPE.CONTACTOS))
  titleMobile = computed(() => getTitleMobileMantenimiento(ARCHIVOS_TYPE.CONTACTOS))

  padding = 'pb-2'
  wlabel = 160

  codcont: string = ''
  nomcont: string = ''

  dataList = signal<Contacto[]>([])
  tableHeader = computed(() => getTableHeaderCliente(ARCHIVOS_TYPE.CONTACTOS))
  altoContainer = computed(() => this.isModal() ? 382 : 300)
  haveData = computed(() => this.dataList().length > 0)

  render = [renderActivoDinamico(['swacti'])]

  opcionesDropdown(row: Contacto): DropdownOption[] {
    return [
      {
        icon: 'editar',
        text: 'Modificar',
        action: () => this.openContacto(row)
      },
      {
        icon: 'trazabilidad',
        text: 'Historial auditoria',
        action: () => this.openAuditoria(row)
      }
    ]
  }

  async openContacto(data?: Contacto) {
    const edit = !!data
    const modal = edit ? 'lg' : 'md'
    const { MdRegisterContactoComponent } = await import('@contacto/features/md-register-contacto/md-register-contacto.component');
    const _modalRef = this.modalService.open(MdRegisterContactoComponent, configModal(modal))
    _modalRef.componentInstance.mantenimientoMode.set(true)
    _modalRef.componentInstance.update.set(edit)
    if (edit) {
      _modalRef.componentInstance.sender = { ...data, activo: data.activo ? 'S' : 'N' }
    }
    handleModal(_modalRef, (result: Contacto) => this.saveContacto(result, edit))
  }

  async saveContacto(data: Contacto, edit: boolean) {
    if (!edit) {
      const response = await this.lastID()
      if (!response.ok) return
      data.codcont = response.result
    }
    const api = edit ? this.service.update(data) : this.service.save(data)
    const [error, _] = await to(firstValueFrom(api))
    if (error) {
      handleErrorsApi(error, this.alertError)
      return
    }
    this.toast.success('Éxito', `Se ${edit ? 'modificó' : 'registró'} correctamente el contacto.`)
    this.search()
  }

  async lastID() {
    const [error, result] = await to(firstValueFrom(this.service.lastID()))
    if (error) {
      this.toast.error('Error', 'No se pudo obtener el último ID de contacto')
      return { ok: false }
    }
    return { ok: true, result }
  }

  search = () => {
    this.service.findAll(false, this.nomcont).subscribe({
      next: (res) => this.dataList.set(res),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    if (usecase == TABLE_EVENTS.RIGHT_CLICK) {
      this.openContacto(data)
    }
  }

  openAuditoria(row?: Contacto) {
    this.modalsArchivosService.openAuditoria(AuditoriaTypes.CONTACTO, row)
  }
}