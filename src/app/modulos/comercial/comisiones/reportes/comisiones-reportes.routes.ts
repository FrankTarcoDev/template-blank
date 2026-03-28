import { Routes } from "@angular/router";
import { MODULO_COMERCIAL } from "@comercial/accesos";
import { REPORTE } from "./utils/constantes";

export default [
    {
        path: '', loadComponent: () => import('./main-reportes-comisiones/main-reportes-comisiones.component').then(c => c.MainReportesComisionesComponent),
        data: {
            title: MODULO_COMERCIAL.ACCESOS.REPORTES_COMISIONES.TITLE
        },
        children: [
            {
                path: '', pathMatch: 'full', redirectTo: MODULO_COMERCIAL.ACCESOS.REPORTE_COMISIONES_RESUMIDO.ROUTE
            },
            {
                path: MODULO_COMERCIAL.ACCESOS.REPORTE_COMISIONES_RESUMIDO.ROUTE , loadComponent: () => import('./resumido-detallado/resumido-detallado.component').then(c => c.ResumidoDetalladoComponent),
                data: {
                    title: MODULO_COMERCIAL.ACCESOS.REPORTE_COMISIONES_RESUMIDO.TITLE,
                    tipo: REPORTE.RESUMIDO
                }
            },
            {
                path: MODULO_COMERCIAL.ACCESOS.REPORTE_COMISIONES_DETALLADO.ROUTE , loadComponent: () => import('./resumido-detallado/resumido-detallado.component').then(c => c.ResumidoDetalladoComponent),
                data: {
                    title: MODULO_COMERCIAL.ACCESOS.REPORTE_COMISIONES_DETALLADO.TITLE,
                    tipo: REPORTE.DETALLADO
                }
            }
        ]
    }

]as Routes;