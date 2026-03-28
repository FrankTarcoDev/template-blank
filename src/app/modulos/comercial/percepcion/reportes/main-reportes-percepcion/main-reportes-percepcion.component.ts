import { Component, signal } from '@angular/core';
import { ItemMenuPage } from '../../../../../shared/models/general/utils.interface';
import { SidebarComponent } from 'ng-components-tsi';
import { MODULO_COMERCIAL } from '@comercial/accesos';

@Component({
  selector: 'app-main-reportes-percepcion',
  imports: [SidebarComponent],
  template: `
    <app-sidebar [lista]="listaMenu()" titleMenu="Reportes percepciones" />
  `
})

export class MainReportesPercepcionComponent {

  listaMenu = signal<ItemMenuPage[]>([
    { nombre: 'Registro de percepciones', ruta: `${MODULO_COMERCIAL.ACCESOS.PERCEPCIONES_REPORTES.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.PERCEPCIONES_REPORTES.ROUTE}/${MODULO_COMERCIAL.ACCESOS.REPORTE_REGISTRO_PERCEPCIONES.ROUTE}` },
    { nombre: 'Registro de percepciones por cliente', ruta: `${MODULO_COMERCIAL.ACCESOS.PERCEPCIONES_REPORTES.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.PERCEPCIONES_REPORTES.ROUTE}/${MODULO_COMERCIAL.ACCESOS.REPORTE_REGISTRO_PERCEPCIONES_CLIENTE.ROUTE}` },
    { nombre: 'Registro de régimen de percepciones', ruta: `${MODULO_COMERCIAL.ACCESOS.PERCEPCIONES_REPORTES.PATH_MODULE}${MODULO_COMERCIAL.ACCESOS.PERCEPCIONES_REPORTES.ROUTE}/${MODULO_COMERCIAL.ACCESOS.REPORTE_REGISTRO_REGIMEN_PERCEPCIONES.ROUTE}` }
  ])
}
