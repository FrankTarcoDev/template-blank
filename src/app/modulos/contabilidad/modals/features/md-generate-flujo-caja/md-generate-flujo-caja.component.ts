import { Component, effect, inject, signal, TemplateRef, viewChild } from '@angular/core';
import { datatableDetalleFlujoCaja } from '@contabilidad/modals/utils/datatable';
import { MdGenericoComponent, InputComponent, AlertErrorService, handleErrorsApi, ButtonComponent, ToastService, TableData, DropdownMenuComponent, DropdownOption } from "ng-components-tsi";
import { MdGenerateFlujoCajaFacade } from '@contabilidad-modals/features/md-generate-flujo-caja/facade/md-generate-flujo-caja.facade';
import { MdGenerateFlujoCajaStore } from '@contabilidad-modals/features/md-generate-flujo-caja/store/md-generate-flujo-caja.store';
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { DecimalPipe } from '@angular/common';
import { MantenerAsientoRequest } from '@contabilidad/mantener-asiento/models/mantener-asiento-request';
import { formatPlanilla } from 'shared-tsi';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { UiRowRegistroComprasSireComponent } from "@contabilidad/registro-compras/ui/ui-row-registro-compras-sire/ui-row-registro-compras-sire.component";
import { FormsModule } from '@angular/forms';

export const CAJA_ORI = {
  'MANTENER_ASIENTO': 1,
  'CAJA_CHICA': 4
}

@Component({
  selector: 'app-md-generate-flujo-caja',
  imports: [MdGenericoComponent, InputComponent, DobleInputBuscarComponent, DecimalPipe, ButtonComponent, UiRowRegistroComprasSireComponent, FormsModule, DropdownMenuComponent],
  templateUrl: './md-generate-flujo-caja.component.html',
  styles: ``,
  providers: [MdGenerateFlujoCajaFacade, MdGenerateFlujoCajaStore]
})
export class MdGenerateFlujoCajaComponent {

  readonly facade = inject(MdGenerateFlujoCajaFacade)
  readonly store = inject(MdGenerateFlujoCajaStore)
  readonly modalService = inject(NgbActiveModal)
  private readonly alertError = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  title = 'Flujo de caja';
  wlabel = 120
  padding = 'pb-2'

  tableHeader = signal<TableData[]>(datatableDetalleFlujoCaja)
  planilla: string = null
  data: MantenerAsientoRequest = null
  caja: string = null

  inputs = viewChild<TemplateRef<any>>('inputTable')
  tableInputs = ['concep', 'coduni', 'codflu']

  optionsDropdownDetalle(data: any): DropdownOption[] {
    return [
      { text: 'Dividir', icon: 'trazabilidad', action: () => this.facade.openReplicarRegistro(data) }
    ]
  }

  constructor() {
    effect(() => {
      if (this.inputs()) {
        this.tableHeader.update(current => current.map(col => this.tableInputs.includes(col.fieldname) ? { ...col, template: this.inputs() } : col))
      }
    })
  }

  async ngOnInit() {
    const response = await this.facade.getResources()
    if (!response.ok) {
      handleErrorsApi(response.error, this.alertError)
      return;
    }
    await this.loadData()
    this.resolverInit()
    this.facade.generateDetail()
  }

  resolverInit() {
    const response = this.facade.dataResolver(this.data, this.caja)
    if (!response.ok) {
      this.alertError.mostrarModalError(response.error)
      this.modalService.dismiss()
    }
  }

  async loadData() {
    if (this.data) return
    const { libro, periodo, mes, asiento } = formatPlanilla(this.planilla)
    const response = await this.facade.loadData(libro, periodo, mes, asiento)
    if (!response.ok) {
      handleErrorsApi(response.error, this.alertError)
      return
    }
    this.data = response.result
  }

  async save() {
    const response = await this.facade.save()
    if (!response.ok) {
      handleErrorsApi(response.error, this.alertError)
      return
    }
    this.toast.success('Exito', 'Los registros de flujo de caja se guardaron correctamente.')
  }

  async liquidar() {
    const response = await this.facade.liquidar()
    if (!response.ok) {
      handleErrorsApi(response.error, this.alertError)
      return
    }
    this.toast.success('Exito', 'Se liquido correctamente')
    this.modalService.close(true)
  }

}
