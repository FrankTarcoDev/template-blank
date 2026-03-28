import { Component } from '@angular/core';
import { MdGenericoComponent, TableUltimateComponent } from 'ng-components-tsi';

@Component({
  selector: 'app-md-configuracion-componentes',
  imports: [MdGenericoComponent, TableUltimateComponent],
  templateUrl: './md-configuracion-componentes.component.html'
})

export class MdConfiguracionComponentesComponent {

  headers = [
    { caption: 'Descripción', fieldname: 'descri', width: 140 },
    { caption: 'Valor', fieldname: 'valor' }
  ]

  keyDocumento: any

  data: Record<any, any> = {
    pvcoti: undefined,
    coti: undefined,
    cotipro: undefined,
    op: undefined,
    oppro: undefined,
    compro: undefined,
    cajati: undefined,
    pventa: undefined,
    market: undefined,
    guides: undefined,
    guirempv: undefined,
    pvcpe: undefined,
    pvcp: undefined
  }

  titles: Record<any, string> = {
    pvcoti: 'Cotizaciones',
    coti: undefined,
    cotipro: undefined,
    op: undefined,
    oppro: undefined,
    compro: undefined,
    cajati: undefined,
    pventa: undefined,
    market: undefined,
    guides: undefined,
    guirempv: undefined,
    pvcpe: 'Comprobantes de pago electronicos',
    pvcp: undefined
  }
}