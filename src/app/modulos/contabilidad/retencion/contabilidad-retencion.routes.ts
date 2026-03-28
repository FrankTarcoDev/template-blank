import { Routes } from "@angular/router";
import { MODULO_CONTABILIDAD } from "@contabilidad/accesos";
import { PAGES_CONTABILIDAD_RETENCION } from "./utils/constantes";

export default [

    {
        path: MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_CONSULTAS.ROUTE,
        loadComponent: () => import('./features/list-retencion/list-retencion.component')
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REGISTRO.ROUTE,
        loadComponent: () => import('./features/register-retencion/register-retencion.component')
    },

    {
        path: 'reportes', loadComponent: () => import('./features/reportes/main-reportes-retencion/main-reportes-retencion.component'),
        data: {
            title: 'Reportes'
        },
        children: [
            {
                path: '', pathMatch: 'full', redirectTo: MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REPORTES_PROVEEDOR.ROUTE
            },
            {
                path: MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REPORTES_PROVEEDOR.ROUTE, loadComponent: () => import('./features/reportes/reportes-retencion-generico/reportes-retencion-generico.component'),
                data: {
                    title: MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REPORTES_PROVEEDOR.TITLE,
                    order:PAGES_CONTABILIDAD_RETENCION.POR_PROVEEDOR
                }
            },

            {
                path: MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REPORTES_REGISTRO.ROUTE, loadComponent: () => import('./features/reportes/reportes-retencion-generico/reportes-retencion-generico.component'),
                data: {
                    title: MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REPORTES_REGISTRO.TITLE,
                    order:PAGES_CONTABILIDAD_RETENCION.POR_REGISTRO
                }
            },

            {
                path: MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REPORTES_LIBRO.ROUTE, loadComponent: () => import('./features/reportes/reportes-retencion-generico/reportes-retencion-generico.component'),
                data: {
                    title: MODULO_CONTABILIDAD.ACCESOS.RETENCIONES_REPORTES_LIBRO.TITLE,
                    order:PAGES_CONTABILIDAD_RETENCION.LIBRO_RETENCIONES
                }
            }
        ]
    }
] as Routes