import { Component, computed, inject, signal, TemplateRef, viewChild } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TableUltimateComponent } from '@shared/utils/general/table-ultimate/table-ultimate.component';
import { MdGenericoComponent } from 'ng-components-tsi';

@Component({
  selector: 'app-md-buscar-documentos',
  imports: [MdGenericoComponent, TableUltimateComponent],
  templateUrl: './md-buscar-documentos.component.html'
})

export class MdBuscarDocumentosComponent {

  private readonly activeModal = inject(NgbActiveModal)

  title = signal('Búsqueda de documentos')
  list = signal([])
  accionTemplate = viewChild<TemplateRef<any>>('accionTemplate')

  datatableBase = [
    { caption: 'Numint', fieldname: 'numint' },
    { caption: 'Serie', fieldname: 'series' },
    { caption: 'Número', fieldname: 'numdoc' },
    { caption: 'Fecha', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'Tipo documento', fieldname: 'desdoc' },
    { caption: 'Cliente', fieldname: 'razonc' },
    { caption: 'Motivo', fieldname: 'desmot' }
  ]
  dataTableBusquedaDocumentos = computed(() => {
    const columnCheck = { caption: '', fieldname: 'selected', width: 50, template: this.accionTemplate() }
    return [columnCheck, ...this.datatableBase]
  })
  numintSelected = signal(null)

  onContinuar() {
    if (!this.numintSelected()) return
    this.activeModal.close(this.numintSelected())
  }
}
