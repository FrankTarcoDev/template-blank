import { Component, computed, inject, signal } from '@angular/core';
import { ChequeService } from '@contabilidad/configuracion/cheque/data-access/cheque.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { handleResource, MdGenericoComponent, TABLE_EVENTS, TableUltimateComponent } from "ng-components-tsi";
import { datatableDetalleCheque } from '../../utils/datatable';

@Component({
  selector: 'app-md-help-cheque',
  imports: [MdGenericoComponent, TableUltimateComponent],
  template: `
    <app-md-generico [title]="title" type="5" >
      <ng-template #body>
        @if (haveData()) {
          <app-table-ultimate [rows]="dataList()" [columns]="tableHeader" [withFiltro]="true" (rowEvent)="rowEvent($event)" ></app-table-ultimate>
        }@else{
          <div class="d-flex flex-column align-items-center gap-2">
            <span class="fw-bold fs-7">No se encontraron resultados</span>
          </div>
        }
      </ng-template>
    </app-md-generico>
  `,
  styles: ``
})
export class MdHelpChequeComponent {
  title = 'Visualiza correlativos de cheques'
  private readonly chequeService = inject(ChequeService)
  private modalService = inject(NgbActiveModal)
  codban = signal<number>(null)
  rxCheque = handleResource(() => this.chequeService.getDetail(this.codban(), 'A'), this.codban)
  dataList = computed(() => this.rxCheque.value() ?? [])
  haveData = computed(() => this.dataList().length > 0)
  tableHeader = datatableDetalleCheque


  rowEvent(event: any) {
    if (event.usecase == TABLE_EVENTS.CLICK) {
      this.modalService.close(event.data)
    }
  }
}
