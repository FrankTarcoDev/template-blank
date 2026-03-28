import { Routes } from "@angular/router";
import { MODULO_COMERCIAL } from "@comercial/accesos";

export default [
    {
        path: '', loadComponent: () => import('./main-reportes-general/main-reportes-general.component').then(c => c.MainReportesGeneralComponent),
        data: {
            title: `${MODULO_COMERCIAL.ACCESOS.REPORTE_REGISTRO_VENTAS.TITLE}`,
        },
        children: [
            {
                path: '', pathMatch: 'full', redirectTo: `${MODULO_COMERCIAL.ACCESOS.REPORTE_REGISTRO_VENTAS.ROUTE}`
            },
            {
                path: `${MODULO_COMERCIAL.ACCESOS.REPORTE_REGISTRO_VENTAS.ROUTE}`, loadComponent: () => import('./registro-ventas/features/registro-ventas.component').then(c => c.RegistroVentasComponent),
                data: {
                    title: `${MODULO_COMERCIAL.ACCESOS.REPORTE_REGISTRO_VENTAS.TITLE}`
                }
            },
            {
                path: `${MODULO_COMERCIAL.ACCESOS.REPORTE_COSTO_VENTAS.ROUTE}`, loadComponent: () => import('./costo-margen-extracto/features/costo-margen-extracto.component').then(c => c.CostoMargenExtractoComponent),
                data: {
                    title: `${MODULO_COMERCIAL.ACCESOS.REPORTE_COSTO_VENTAS.TITLE}`
                }
            },
            {
                path: `${MODULO_COMERCIAL.ACCESOS.REPORTE_MARGEN_UTILIDAD.ROUTE}`, loadComponent: () => import('./costo-margen-extracto/features/costo-margen-extracto.component').then(c => c.CostoMargenExtractoComponent),
                data: {
                    title: `${MODULO_COMERCIAL.ACCESOS.REPORTE_MARGEN_UTILIDAD.TITLE}`
                }
            },
            {
                path: `${MODULO_COMERCIAL.ACCESOS.REPORTE_EXTRACTO_VENTAS.ROUTE}`, loadComponent: () => import('./costo-margen-extracto/features/costo-margen-extracto.component').then(c => c.CostoMargenExtractoComponent),
                data: {
                    title: `${MODULO_COMERCIAL.ACCESOS.REPORTE_EXTRACTO_VENTAS.TITLE}`
                }
            },
            {
                path: `${MODULO_COMERCIAL.ACCESOS.REPORTE_RESUMEN_VENTAS_COMPRAS.ROUTE}`, loadComponent: () => import('./resumen-ventas-compras/features/resumen-ventas-compras.component').then(c => c.ResumenVentasComprasComponent),
                data: {
                    title: `${MODULO_COMERCIAL.ACCESOS.REPORTE_RESUMEN_VENTAS_COMPRAS.TITLE}`
                }
            },
            {
                path: `${MODULO_COMERCIAL.ACCESOS.REPORTE_REGISTRO_GUIAS.ROUTE}`, loadComponent: () => import('./registro-guias/features/registro-guias.component').then(c => c.RegistroGuiasComponent),
                data: {
                    title: `${MODULO_COMERCIAL.ACCESOS.REPORTE_REGISTRO_GUIAS.TITLE}`
                }
            }
        ]
    }
] as Routes