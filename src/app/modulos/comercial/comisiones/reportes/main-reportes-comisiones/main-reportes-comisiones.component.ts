import { Component, signal } from '@angular/core';
import { MODULO_COMERCIAL } from '@comercial/accesos';
import { ItemMenuPage, SidebarComponent } from 'ng-components-tsi';

@Component({
  selector: 'app-main-reportes-comisiones',
  imports: [SidebarComponent],
  templateUrl: './main-reportes-comisiones.component.html',
  styleUrl: './main-reportes-comisiones.component.scss'
})
export class MainReportesComisionesComponent {
   listaMenu = signal<ItemMenuPage[]>([
    { nombre: MODULO_COMERCIAL.ACCESOS.REPORTE_COMISIONES_RESUMIDO.TITLE, ruta: MODULO_COMERCIAL.ACCESOS.REPORTE_COMISIONES_RESUMIDO.ROUTE },
    { nombre: MODULO_COMERCIAL.ACCESOS.REPORTE_COMISIONES_DETALLADO.TITLE, ruta: MODULO_COMERCIAL.ACCESOS.REPORTE_COMISIONES_DETALLADO.ROUTE }
  ])
}
