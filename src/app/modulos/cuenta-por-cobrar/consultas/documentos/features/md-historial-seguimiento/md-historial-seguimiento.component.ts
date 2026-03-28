import { Component, computed, signal } from '@angular/core';
import { MdGenericoComponent, TableUltimateComponent } from 'ng-components-tsi';
import { HistorialSeguimientoResponse } from '../../models/historial-seguimiento.response';
import { datatableHistorialSeguimiento } from '../../utils/datatable';
@Component({
  selector: 'app-md-historial-seguimiento',
  imports: [MdGenericoComponent, TableUltimateComponent],
  template: `
    <app-md-generico [title]="title()" type="5">
      <ng-template #body>
        <app-table-ultimate [rows]="dataList()" [columns]="tableHeader" [activeMobileMode]="false"/>
      </ng-template>
    </app-md-generico>
  `
})

export class MdHistorialSeguimientoComponent {

  dataList = signal<HistorialSeguimientoResponse[]>([])
  title = computed(() => {
    const lista = this.dataList()
    if (lista.length == 0) {
      return 'Historial de seguimiento de cobranza'
    }
    return `Historial de seguimiento de cobranza - ${lista[0].serie} - ${lista[0].numero}`
  })
  tableHeader = datatableHistorialSeguimiento
}
