import { Component, computed, signal } from '@angular/core';
import { MdGenericoComponent, TableUltimateComponent } from "ng-components-tsi";
import { CajaChicaHistorialResponse } from '../../models/caja-chica-historial-response';
import { datatableHistorialAprobacionCajaChica } from '../../utils/datatable';
import { renderEstadoCajaChica } from '../../../../../shared/utils/general/render-table';

@Component({
  selector: 'app-md-historial-aprobacion',
  imports: [MdGenericoComponent, TableUltimateComponent],
  template: `
    <app-md-generico [title]="title" type="5" >
      <ng-template #body>
        <app-table-ultimate [rows]="dataList" [columns]="tableHeader" [rendered]="condiciones()" [altoContainer]="300" titleTabla="Aprobacion" [rowClassFn]="rowClassFn" />
      </ng-template>
    </app-md-generico>
  `,
  styles: ``
})
export class MdHistorialAprobacionComponent {
  title = "Historial de aprobaciones"

  dataList:CajaChicaHistorialResponse[] = []

  tableHeader = datatableHistorialAprobacionCajaChica

  isRendicion = signal<boolean>(false)
  condiciones = computed(() => {
    return [renderEstadoCajaChica(this.isRendicion(), 'situac')]
  })

  rowClassFn = (row: CajaChicaHistorialResponse) => ''

  // ngOnInit() {
  //   this.dataList = this.formateadorService.procesarLista(this.dataList,this.tableHeader)
  // }
}
