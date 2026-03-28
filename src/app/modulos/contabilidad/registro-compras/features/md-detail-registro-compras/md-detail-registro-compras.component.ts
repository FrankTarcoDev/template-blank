import { Component } from '@angular/core';
import RegisterRegistroComprasComponent from '../register-registro-compras/register-registro-compras.component';
import { MdGenericoComponent } from "ng-components-tsi";

@Component({
  selector: 'app-md-detail-registro-compras',
  imports: [RegisterRegistroComprasComponent, MdGenericoComponent],
  template: `
    <app-md-generico title="Detalle de documento" type="5" >
      <ng-template #body>
        <app-register-registro-compras [numint]="numint" [readonly]="true" />
      </ng-template>
    </app-md-generico>
  `,
  styles: ``
})
export class MdDetailRegistroComprasComponent {
  numint = ''
}
