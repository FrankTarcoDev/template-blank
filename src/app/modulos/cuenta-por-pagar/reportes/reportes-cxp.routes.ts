import { Routes } from '@angular/router';
import { MODULO_CUENTA_PAGAR } from '@cuentas-pagar/accesos';
import { REPORTE } from './documentos-pendientes/utils/constantes';



export default [
    {
        path: '', loadComponent: () => import('./main-reportes-cxp/main-reportes-cxp').then(c => c.MainReportesCxp),
        data: {
            title: MODULO_CUENTA_PAGAR.ACCESOS.REPORTES_DOCUMENTOS_PENDIENTES.TITLE,
            reporteType: REPORTE.DOCUMENTOS_PENDIENTES
        },
        children: [
            {
                path: '', pathMatch: 'full', redirectTo: MODULO_CUENTA_PAGAR.ACCESOS.REPORTES_DOCUMENTOS_PENDIENTES.ROUTE
            },
            {
                path: MODULO_CUENTA_PAGAR.ACCESOS.REPORTES_DOCUMENTOS_PENDIENTES.ROUTE, loadComponent: () => import('./documentos-pendientes/features/documentos-pendientes/documentos-pendientes').then(c => c.DocumentosPendientes),
                data: {
                    title: MODULO_CUENTA_PAGAR.ACCESOS.REPORTES_DOCUMENTOS_PENDIENTES.TITLE,
                    reporteType: REPORTE.DOCUMENTOS_PENDIENTES
                }
            },
            {
                path: MODULO_CUENTA_PAGAR.ACCESOS.REPORTES_DOCUMENTOS_CANCELADOS.ROUTE, loadComponent: () => import('./documentos-pendientes/features/documentos-pendientes/documentos-pendientes').then(c => c.DocumentosPendientes),
                data: {
                    title: MODULO_CUENTA_PAGAR.ACCESOS.REPORTES_DOCUMENTOS_CANCELADOS.TITLE,
                    reporteType: REPORTE.DOCUMENTOS_CANCELADOS
                }
            },
            {
                path: MODULO_CUENTA_PAGAR.ACCESOS.REPORTES_DOCUMENTOS_PENDIENTES_FECHA.ROUTE, loadComponent: () => import('./documentos-pendientes/features/documentos-pendientes/documentos-pendientes').then(c => c.DocumentosPendientes),
                data: {
                    title: MODULO_CUENTA_PAGAR.ACCESOS.REPORTES_DOCUMENTOS_PENDIENTES_FECHA.TITLE,
                    reporteType: REPORTE.DOCUMENTOS_PENDIENTES_FECHA
                }
            },
            {
                path: MODULO_CUENTA_PAGAR.ACCESOS.REPORTES_DETRACCION.ROUTE, loadComponent: () => import('./detraccion/features/detracciones/detracciones').then(c => c.Detracciones),
                data: {
                    title: MODULO_CUENTA_PAGAR.ACCESOS.REPORTES_DETRACCION.TITLE,
                }
            }
        ]
    }
] as Routes