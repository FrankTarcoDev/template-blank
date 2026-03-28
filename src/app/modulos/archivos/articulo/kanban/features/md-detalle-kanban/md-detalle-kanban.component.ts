import { Component, computed, effect, inject, signal } from '@angular/core';
import { CheckBoxComponent, handleEmptyResult, MdGenericoComponent, SelectedRow, TableUltimateComponent, ToastService } from 'ng-components-tsi';
import { datatableDetalleKanban } from '../../../../../logistica/requerimiento-compra/utils/datatable';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { KanbanManagerService } from '@archivos/articulo/kanban/data-access/kanban-manager.service';

@Component({
  selector: 'app-md-detalle-kanban',
  imports: [MdGenericoComponent, CheckBoxComponent, TableUltimateComponent],
  template: `
    <app-md-generico [title]="title()" [type]="typeMd()" (continuar)="closeWithData()">
      <ng-template #body>
          <app-check-box label="Solo pendientes"  [(binding)]="swreqoc" />
          <app-table-ultimate [rows]="dataList()" [columns]="tableHeader" [activeMobileMode]="false" [withFiltro]="true" [withCheckbox]="true" [(selectItems)]="selectedItems" [altoContainer]="335" />
      </ng-template>
    </app-md-generico>
  `
})

export class MdDetalleKanbanComponent {

  private kanbanManagerService = inject(KanbanManagerService)

  private readonly activeModal = inject(NgbActiveModal)
  private readonly toast = inject(ToastService)

  title = computed(() => `Detalle de Kanban ${this.row().codkan} - ${this.row().deskan}`)

  row = signal<any>({})
  swreqoc = signal<boolean>(false)

  dataList = signal<any[]>([])
  tableHeader = datatableDetalleKanban

  selectedItems = signal<SelectedRow<any>[]>([])

  typeMd = computed<'1' | '5'>(() => this.selectedItems().length > 0 ? '1' : '5')

  constructor() {
    effect(() => {
      this.swreqoc()
      this.findAll()
    })
  }

  findAll() {
    this.selectedItems.set([])
    this.kanbanManagerService.findDetalleKanbanPendientes(this.row().codkan, this.row().tipinv, this.row().codalm, this.swreqoc() ? 'N' : 'S').subscribe({
      next: (res) => this.dataList.set(res),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  closeWithData() { this.activeModal.close(this.selectedItems().map(i => i.data)) }
}