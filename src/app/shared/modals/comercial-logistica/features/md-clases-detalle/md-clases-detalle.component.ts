import { Component, computed, effect, inject, signal, TemplateRef, viewChild } from '@angular/core';
import { configModal, DropdownMenuComponent, DropdownOption, handleModal, InputComponent, MdGenericoComponent, TableUltimateComponent } from 'ng-components-tsi';
import { DetalleDocumentosCab } from '@shared/models/comercial-logistica/models-comercial-logistica.model';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ClaseDetalle } from './models/clase-detalle.model';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { configInputObservacion } from './utils/inputs';

@Component({
  selector: 'app-md-clases-detalle',
  imports: [MdGenericoComponent, TableUltimateComponent, InputComponent, DropdownMenuComponent, DobleInputBuscarComponent],
  templateUrl: './md-clases-detalle.component.html'
})

export class MdClasesDetalleComponent {

  private readonly activeModal = inject(NgbActiveModal)
  private readonly modalService = inject(NgbModal)

  title = 'Clases'
  dataTableClases = []
  itemDetalle = signal<DetalleDocumentosCab>(null)
  clasesDetalle = computed<ClaseDetalle[]>(() => (this.itemDetalle()?.clases ?? []).map(clase => ({ ...clase })));
  tipdoc = signal<number>(null)

  accionTemplate = viewChild<TemplateRef<any>>('accionTemplate')

  constructor() {
    effect(() => {
      if (this.accionTemplate()) {
        this.dataTableClases = [
          { caption: 'Código', fieldname: 'clase', width: 70 },
          { caption: 'Descripción', fieldname: 'desclase' },
          { caption: 'Valor', fieldname: 'tipo', template: this.accionTemplate() }
        ]
      }
    })
  }

  continuar() {
    this.activeModal.close(this.clasesDetalle())
  }

  optionsDropdownDetalle(data: any): DropdownOption[] { return [{ icon: 'trazabilidad', text: 'Observación', action: () => this.openObservacionClaseDetalle(data) }] }

  async openObservacionClaseDetalle(claseDetalleItem: ClaseDetalle) {
    const inputs = configInputObservacion
    const { MdRegistroGenericoComponent } = await import('@shared/modals/general/features/md-registro-generico/md-registro-generico.component');
    const _modalRef = this.modalService.open(MdRegistroGenericoComponent, configModal('md'))
    _modalRef.componentInstance.nameMantenimiento = 'observación'
    _modalRef.componentInstance.inputs = inputs
    _modalRef.componentInstance.sender = { ...claseDetalleItem }
    handleModal(_modalRef, (result: any) => claseDetalleItem.observ = result.observ)
  }
}