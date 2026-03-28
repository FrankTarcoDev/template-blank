import { Routes } from '@angular/router';
import { REPORTE } from './documentos-pendientes/utils/constantes';
import { MODULO_CUENTA_COBRAR } from '@cuentas-cobrar/accesos';


export default [
    {
        path: '', loadComponent: () => import('./main-reportes-cxc/main-reportes-cxc.component').then(c => c.MainReportesCxcComponent),
        data: {
            title: MODULO_CUENTA_COBRAR.ACCESOS.REPORTES_DOCUMENTOS_PENDIENTES.TITLE,
            reporteType: REPORTE.DOCUMENTOS_PENDIENTES
        },
        children: [
            {
                path: '', pathMatch: 'full', redirectTo: MODULO_CUENTA_COBRAR.ACCESOS.REPORTES_DOCUMENTOS_PENDIENTES.ROUTE
            },
            {
                path: MODULO_CUENTA_COBRAR.ACCESOS.REPORTES_DOCUMENTOS_PENDIENTES.ROUTE, loadComponent: () => import('./documentos-pendientes/features/documentos-pendientes.component').then(c => c.DocumentosPendientesComponent),
                data: {
                    title: MODULO_CUENTA_COBRAR.ACCESOS.REPORTES_DOCUMENTOS_PENDIENTES.TITLE,
                    reporteType: REPORTE.DOCUMENTOS_PENDIENTES
                }
            },
            {
                path: MODULO_CUENTA_COBRAR.ACCESOS.REPORTES_DOCUMENTOS_CANCELADOS.ROUTE, loadComponent: () => import('./documentos-pendientes/features/documentos-pendientes.component').then(c => c.DocumentosPendientesComponent),
                data: {
                    title: MODULO_CUENTA_COBRAR.ACCESOS.REPORTES_DOCUMENTOS_CANCELADOS.TITLE,
                    reporteType: REPORTE.DOCUMENTOS_CANCELADOS
                }
            },
            {
                path: MODULO_CUENTA_COBRAR.ACCESOS.REPORTES_DOCUMENTOS_PENDIENTES_FECHA.ROUTE, loadComponent: () => import('./documentos-pendientes/features/documentos-pendientes.component').then(c => c.DocumentosPendientesComponent),
                data: {
                    title: MODULO_CUENTA_COBRAR.ACCESOS.REPORTES_DOCUMENTOS_PENDIENTES_FECHA.TITLE,
                    reporteType: REPORTE.DOCUMENTOS_PENDIENTES_FECHA
                }
            }
        ]
    }
] as Routes