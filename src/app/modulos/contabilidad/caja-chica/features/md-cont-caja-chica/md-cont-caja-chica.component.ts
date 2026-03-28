import { Component } from '@angular/core';
import { MdGenericoComponent } from "ng-components-tsi";
import ContCajaChicaComponent from "@caja-chica/features/cont-caja-chica/cont-caja-chica.component";
import { CajaChicaRequest } from '@contabilidad/caja-chica/models/caja-chica-request';

@Component({
  selector: 'app-md-cont-caja-chica',
  imports: [MdGenericoComponent, ContCajaChicaComponent],
  template: `
    <app-md-generico title="Contabilización rápida" type="5" >
      <ng-template #body>
        <app-cont-caja-chica [numint]="numint" [dataCaja]="data" [isModal]="true" />
      </ng-template>
    </app-md-generico>
  `,
  styles: ``
})
export class MdContCajaChicaComponent {
  numint: string = '';
  data: CajaChicaRequest | null = null;
}
