import { Component } from '@angular/core';
import { MdGenericoComponent } from "ng-components-tsi";
import RegisterCajaChicaComponent from '../register-caja-chica/register-caja-chica.component';

@Component({
  selector: 'app-md-detail-caja-chica',
  imports: [MdGenericoComponent, RegisterCajaChicaComponent],
  template: `
    <app-md-generico title="Detalle de caja chica" type="5" >
      <ng-template #body>
        <app-register-caja-chica [numint]="numint" [readonly]="true" />
      </ng-template>
    </app-md-generico>
  `,
  styles: ``
})
export class MdDetailCajaChicaComponent {
  numint: string = '';
}
