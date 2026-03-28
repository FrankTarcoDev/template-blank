import { Component, computed, inject } from '@angular/core';
import { CentroCostoService } from '@contabilidad-configuracion-centro-costo/data-access/centro-costo.service';
import { datatableCentroCosto } from '@contabilidad-configuracion-centro-costo/utils/datatable';
import { handleResource, ButtonComponent, TableUltimateComponent, configModal, handleModal, AlertConfirmationService, handleErrorsApi, AlertErrorService, ToastService, DropdownOption, DropdownMenuComponent, TABLE_EVENTS } from 'ng-components-tsi';
import { renderActivoDinamico } from '@shared/utils/general/render-table';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CentroCostoResponse } from '../../models/centro-costo-response.model';
import { to } from 'shared-tsi';
import { firstValueFrom } from 'rxjs';
import { ModalsArchivosService } from '@archivos/shared/data-access/modals-archivos.service';
import { AuditoriaTypes } from '@archivos/shared/models/auditoria-type';

@Component({
  selector: 'app-list-centro-costo',
  imports: [ButtonComponent, TableUltimateComponent, DropdownMenuComponent],
  template: `
    <div class="d-flex flex-column justify-content-between flex-sm-row">
      <app-button color="verde" icon="agregar" texto="Nuevo" (accion)="openRegister()" class="pb-1 pb-sm-0"/>
      <app-button texto="Historial eliminación" icon="refresh" color="negro" (accion)="openAuditoria()" />
    </div>
    
    <div class="row">
      <div class="col-md-12 mt-3">
        <app-table-ultimate [columns]="tableHeader" [rows]="dataList()" [altoContainer]="altoContainer" [withFiltro]="true" [activeMobileMode]="false"
         [rendered]="condicionesCeldas" (rowEvent)="rowEvent($event)">
          <ng-template #customActions let-row>
            <app-dropdown-menu [options]="optionsDropdown(row)" />
          </ng-template>
        </app-table-ultimate>
      </div>
    </div>
  `
})

export default class ListCentroCostoComponent {

  private centroCostoService = inject(CentroCostoService)

  private readonly modalService = inject(NgbModal)
  private readonly modalsArchivosService = inject(ModalsArchivosService)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  rxListado = handleResource(() => this.centroCostoService.findAll())
  dataList = computed<CentroCostoResponse[]>(() => this.rxListado.value() ?? [])

  tableHeader = datatableCentroCosto

  altoContainer = 232

  condicionesCeldas = [renderActivoDinamico(['destino', 'succcosto', 'swacti'])]

  optionsDropdown(row: CentroCostoResponse): DropdownOption[] {
    return [
      {
        icon: 'editar',
        text: 'Modificar',
        action: () => this.openRegister(row)
      },
      {
        icon: 'eliminar',
        text: 'Eliminar',
        action: () => this.delete(row)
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
      this.openRegister(data)
    }
  }

  async openRegister(row?: CentroCostoResponse) {
    const isUpdate = !!row
    const { MdRegisterCentroCostoComponent } = await import('@contabilidad-configuracion-centro-costo/features/md-register-centro-costo/md-register-centro-costo.component')
    const _modalRef = this.modalService.open(MdRegisterCentroCostoComponent, configModal('lg'))
    _modalRef.componentInstance.isUpdate.set(isUpdate)
    if (isUpdate) _modalRef.componentInstance.sender = {
      ...row,
      disabledCodigo: true,
      disabledDestin: !!row.destin,
      boolDestino: row.destino == 'S',
      boolSubccosto: row.succcosto == 'S'
    }
    handleModal(_modalRef, (result: boolean) => this.reload(result))
  }

  reload(result: boolean) {
    if (!result) return
    this.rxListado.reload()
  }

  async delete(row: CentroCostoResponse) {
    const message = `¿Está seguro de eliminar el centro de costo <b>${row.codigo} - ${row.descri}</b>?`
    const confirm = await this.alertConfirmationService.mostrarModalConfirmacion({ showTextarea: false, texto: message })
    if (!confirm) return
    const [error, _] = await to(firstValueFrom(this.centroCostoService.delete(row.codigo)))
    if (error) {
      handleErrorsApi(error, this.alertErrorService)
      return
    }
    this.toast.success('Éxito', 'Se eliminó correctamente el centro de costo.')
    this.rxListado.reload()
  }

  openAuditoria(row?: CentroCostoResponse) {
    this.modalsArchivosService.openAuditoria(AuditoriaTypes.CENTRO_COSTOS, row)
  }
}