import { Component, signal } from '@angular/core';
import { MODULO_CONTABILIDAD } from '@contabilidad/accesos';
import { ItemMenuPage, SidebarComponent } from "ng-components-tsi";

@Component({
  selector: 'app-main-reportes-retencion',
  imports: [SidebarComponent],
  template: `
    <app-sidebar [lista]="listaMenu()" titleMenu="Reporte de retenciones" />
  `,
  styles: ``
})
export default class MainReportesRetencionComponent {
  listaMenu = signal<ItemMenuPage[]>([
    { nombre: `[001] ${MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REPORTES_PROVEEDOR.TITLE}`, ruta: `${MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REPORTES_PROVEEDOR.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REPORTES_PROVEEDOR.ROUTE}` },
    { nombre: `[002] ${MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REPORTES_REGISTRO.TITLE}`, ruta: `${MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REPORTES_REGISTRO.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REPORTES_REGISTRO.ROUTE}` },
    { nombre: `[003] ${MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REPORTES_LIBRO.TITLE}`, ruta: `${MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REPORTES_LIBRO.PATH_MODULE}${MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REPORTES_LIBRO.ROUTE}` },
  ])
}
