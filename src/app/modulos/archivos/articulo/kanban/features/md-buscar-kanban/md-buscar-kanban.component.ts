import { Component, inject, signal } from '@angular/core';
import { configModal, handleEmptyResult, MdGenericoComponent, TableUltimateComponent, ToastService } from 'ng-components-tsi';
import { datatableKanban } from '../../../../../logistica/requerimiento-compra/utils/datatable';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { KanbanManagerService } from '@archivos/articulo/kanban/data-access/kanban-manager.service';

@Component({
  selector: 'app-md-buscar-kanban',
  imports: [MdGenericoComponent, TableUltimateComponent],
  template: `
    <app-md-generico [title]="title" type="5" >
      <ng-template #body>
          <app-table-ultimate [rows]="dataList()" [columns]="tableHeader" [activeMobileMode]="false" [withFiltro]="true">
            <ng-template #customActions let-row>
              <i class="fa fa-plus fs-6 px-2 py-2 my-1 rounded-2 text-secondary shadow-sm cursor-pointer"
                title="Detalle de Kanban" (click)="detalleKanban(row)"></i>
            </ng-template>
          </app-table-ultimate>
      </ng-template>
    </app-md-generico>
  `
})

export class MdBuscarKanbanComponent {

  private kanbanManagerService = inject(KanbanManagerService)

  private readonly modalService = inject(NgbModal)
  private readonly activeModal = inject(NgbActiveModal)
  private readonly toast = inject(ToastService)

  title = 'Búsqueda de Kanban'

  dataList = signal<any[]>([])
  tableHeader = datatableKanban

  ngOnInit() {
    this.findAll()
  }

  findAll() {
    this.kanbanManagerService.findKanbanPendientes().subscribe({
      next: (res) => this.dataList.set(res),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  async detalleKanban(row: any) {
    const { MdDetalleKanbanComponent } = await import('../md-detalle-kanban/md-detalle-kanban.component')
    const _modalRef = this.modalService.open(MdDetalleKanbanComponent, configModal('md'))
    _modalRef.componentInstance.row.set(row)
    _modalRef.result.then((result) => { this.activeModal.close(result) }, () => { })
  }
}