import { Routes } from "@angular/router";
import { MODULO_COMERCIAL } from "@comercial/accesos";

export default [
    {
        path: '', loadComponent: () => import('./main-reportes-percepcion/main-reportes-percepcion.component').then(c => c.MainReportesPercepcionComponent),
        data: {
            title: MODULO_COMERCIAL.ACCESOS.PERCEPCIONES_REPORTES.TITLE
        },
        children: [
            {
                path: '', pathMatch: 'full', redirectTo: MODULO_COMERCIAL.ACCESOS.REPORTE_REGISTRO_PERCEPCIONES.ROUTE
            },
            {
                path: MODULO_COMERCIAL.ACCESOS.REPORTE_REGISTRO_PERCEPCIONES.ROUTE, loadComponent: () => import('./registro-percepciones/features/registro-percepciones.component').then(c => c.RegistroPercepcionesComponent),
                data: {
                    title: MODULO_COMERCIAL.ACCESOS.REPORTE_REGISTRO_PERCEPCIONES.TITLE
                }
            },
            {
                path: MODULO_COMERCIAL.ACCESOS.REPORTE_REGISTRO_PERCEPCIONES_CLIENTE.ROUTE, loadComponent: () => import('./registro-percepciones/features/registro-percepciones.component').then(c => c.RegistroPercepcionesComponent),
                data: {
                    title: MODULO_COMERCIAL.ACCESOS.REPORTE_REGISTRO_PERCEPCIONES_CLIENTE.TITLE
                }
            },
            {
                path: MODULO_COMERCIAL.ACCESOS.REPORTE_REGISTRO_REGIMEN_PERCEPCIONES.ROUTE, loadComponent: () => import('./registro-percepciones/features/registro-percepciones.component').then(c => c.RegistroPercepcionesComponent),
                data: {
                    title: MODULO_COMERCIAL.ACCESOS.REPORTE_REGISTRO_REGIMEN_PERCEPCIONES.TITLE
                }
            }
        ]
    }
] as Routes