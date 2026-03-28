import { Component, signal } from '@angular/core';
import { CellRendered, MdGenericoComponent, TableData, TableUltimateComponent, AlertaComponent } from "ng-components-tsi";

@Component({
  selector: 'app-md-list-generico',
  imports: [MdGenericoComponent, TableUltimateComponent, AlertaComponent],
  template: `
  <app-md-generico [title]="title" type="5" >
    <ng-template #body>
      @if(showAlerta()){
        <div class="py-2">
           <app-alerta [mensaje]="textAlerta" [validateSalto]="true" />
        </div>
      }
        <app-table-ultimate [rows]="rows()" [columns]="columns()" [activeMobileMode]="false" [rendered]="render" />
    </ng-template>
  </app-md-generico>
  `
})

export class MdListGenericoComponent {

  title = 'Factores configurados'

  rows = signal<any[]>([])
  columns = signal<TableData[]>([])

  render: CellRendered[] = []
  showAlerta = signal<boolean>(false)
  textAlerta = ``
}
