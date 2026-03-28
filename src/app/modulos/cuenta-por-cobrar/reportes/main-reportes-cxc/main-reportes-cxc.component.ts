import { Component, signal } from '@angular/core';
import { MODULO_CUENTA_COBRAR } from '@cuentas-cobrar/accesos';
import { ItemMenuPage, SidebarComponent } from 'ng-components-tsi';

@Component({
  selector: 'app-main-reportes-cxc',
  imports: [SidebarComponent],
  templateUrl: './main-reportes-cxc.component.html',
  styleUrl: './main-reportes-cxc.component.scss'
})
export class MainReportesCxcComponent {
   listaMenu = signal<ItemMenuPage[]>([
    { nombre: MODULO_CUENTA_COBRAR.ACCESOS.REPORTES_DOCUMENTOS_PENDIENTES.TITLE, ruta: `${MODULO_CUENTA_COBRAR.ACCESOS.REPORTES_DOCUMENTOS_PENDIENTES.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.REPORTES_DOCUMENTOS_PENDIENTES.ROUTE}` },
    { nombre: MODULO_CUENTA_COBRAR.ACCESOS.REPORTES_DOCUMENTOS_CANCELADOS.TITLE, ruta: `${MODULO_CUENTA_COBRAR.ACCESOS.REPORTES_DOCUMENTOS_CANCELADOS.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.REPORTES_DOCUMENTOS_CANCELADOS.ROUTE}` },
    { nombre: MODULO_CUENTA_COBRAR.ACCESOS.REPORTES_DOCUMENTOS_PENDIENTES_FECHA.TITLE, ruta: `${MODULO_CUENTA_COBRAR.ACCESOS.REPORTES_DOCUMENTOS_PENDIENTES_FECHA.PATH_MODULE}${MODULO_CUENTA_COBRAR.ACCESOS.REPORTES_DOCUMENTOS_PENDIENTES_FECHA.ROUTE}` }
  ])
}
