import { Routes } from "@angular/router";
import { MODULO_LOGISTICA } from "modulos/logistica/accesos";
import { keyReportesLogistica } from "./utils/constantes";

export default [
    {
        path: '', loadComponent: () => import('./features/main-reportes-logistica/main-reportes-logistica.component').then(c => c.MainReportesLogisticaComponent),
        data: { title: `${MODULO_LOGISTICA.ACCESOS.REPORTE_STOCK_MENSUAL_FAMILIA.TITLE}` },
        children: [
            {
                path: '', pathMatch: 'full', redirectTo: `${MODULO_LOGISTICA.ACCESOS.REPORTE_STOCK_MENSUAL_FAMILIA.ROUTE}`
            },
            {
                path: `${MODULO_LOGISTICA.ACCESOS.REPORTE_STOCK_MENSUAL_FAMILIA.ROUTE}`, loadComponent: () => import('./features/report-stock-mensual-familia-kardex-unidades-fisicas-valorizado/report-stock-mensual-familia-kardex-unidades-fisicas-valorizado.component').then(c => c.ReportStockMensualFamiliaKardexUnidadesFisicasValorizadoComponent),
                data: { title: `${MODULO_LOGISTICA.ACCESOS.REPORTE_STOCK_MENSUAL_FAMILIA.TITLE}`, type: keyReportesLogistica.STOCK_MENSUAL_FAMILIA }
            },
            {
                path: `${MODULO_LOGISTICA.ACCESOS.REPORTE_STOCK_MENSUAL_FAMILIA_COSTOS.ROUTE}`, loadComponent: () => import('./features/report-stock-mensual-familia-kardex-unidades-fisicas-valorizado/report-stock-mensual-familia-kardex-unidades-fisicas-valorizado.component').then(c => c.ReportStockMensualFamiliaKardexUnidadesFisicasValorizadoComponent),
                data: { title: `${MODULO_LOGISTICA.ACCESOS.REPORTE_STOCK_MENSUAL_FAMILIA_COSTOS.TITLE}`, type: keyReportesLogistica.STOCK_MENSUAL_FAMILIA_COSTOS }
            },
            {
                path: `${MODULO_LOGISTICA.ACCESOS.REPORTE_KARDEX_VALORIZADO.ROUTE}`, loadComponent: () => import('./features/report-stock-mensual-familia-kardex-unidades-fisicas-valorizado/report-stock-mensual-familia-kardex-unidades-fisicas-valorizado.component').then(c => c.ReportStockMensualFamiliaKardexUnidadesFisicasValorizadoComponent),
                data: { title: `${MODULO_LOGISTICA.ACCESOS.REPORTE_KARDEX_VALORIZADO.TITLE}`, type: keyReportesLogistica.KARDEX_VALORIZADO }
            },
            {
                path: `${MODULO_LOGISTICA.ACCESOS.REPORTE_VALORIZACION_INVENTARIO_KARDEX.ROUTE}`, loadComponent: () => import('./features/report-valorizacion-inventarios-kardex/report-valorizacion-inventarios-kardex.component').then(c => c.ReportValorizacionInventariosKardexComponent),
                data: { title: `${MODULO_LOGISTICA.ACCESOS.REPORTE_VALORIZACION_INVENTARIO_KARDEX.TITLE}`, type: keyReportesLogistica.VALORIZACION_INVENTARIO_KARDEX }
            },
            {
                path: `${MODULO_LOGISTICA.ACCESOS.REPORTE_INGRESOS_SALIDAS_MOTIVO.ROUTE}`, loadComponent: () => import('./features/report-ingresos-salidas-motivo/report-ingresos-salidas-motivo.component').then(c => c.ReportIngresosSalidasMotivoComponent),
                data: { title: `${MODULO_LOGISTICA.ACCESOS.REPORTE_INGRESOS_SALIDAS_MOTIVO.TITLE}`, type: keyReportesLogistica.INGRESOS_SALIDAS_MOTIVO }
            },
            {
                path: `${MODULO_LOGISTICA.ACCESOS.REPORTE_GUIAS_REMISION_CANJEADAS.ROUTE}`, loadComponent: () => import('./features/report-guias-remision-canjeadas-transito/report-guias-remision-canjeadas-transito.component').then(c => c.ReportGuiasRemisionCanjeadasTransitoComponent),
                data: { title: `${MODULO_LOGISTICA.ACCESOS.REPORTE_GUIAS_REMISION_CANJEADAS.TITLE}`, type: keyReportesLogistica.GUIAS_REMISION_CANJEADAS }
            },
            {
                path: `${MODULO_LOGISTICA.ACCESOS.REPORTE_ETIQUETAS_ACTIVAS_CLASES.ROUTE}`, loadComponent: () => import('./features/report-etiquetas-activas-clases/report-etiquetas-activas-clases.component').then(c => c.ReportEtiquetasActivasClasesComponent),
                data: { title: `${MODULO_LOGISTICA.ACCESOS.REPORTE_ETIQUETAS_ACTIVAS_CLASES.TITLE}` }
            },
            {
                path: `${MODULO_LOGISTICA.ACCESOS.REPORTE_RESUMEN_INGRESOS_SALIDAS_MOTIVO.ROUTE}`, loadComponent: () => import('./features/report-resumen-ingresos-salida-motivos-stock-valorizado-almacen/report-resumen-ingresos-salida-motivos-stock-valorizado-almacen.component').then(c => c.ReportResumenIngresosSalidaMotivosStockValorizadoAlmacenComponent),
                data: { title: `${MODULO_LOGISTICA.ACCESOS.REPORTE_RESUMEN_INGRESOS_SALIDAS_MOTIVO.TITLE}`, type: keyReportesLogistica.RESUMEN_INGRESOS_SALIDAS_MOTIVO }
            },
            {
                path: `${MODULO_LOGISTICA.ACCESOS.REPORTE_RESUMEN_STOCK_VALORIZADO_ALMACEN.ROUTE}`, loadComponent: () => import('./features/report-resumen-ingresos-salida-motivos-stock-valorizado-almacen/report-resumen-ingresos-salida-motivos-stock-valorizado-almacen.component').then(c => c.ReportResumenIngresosSalidaMotivosStockValorizadoAlmacenComponent),
                data: { title: `${MODULO_LOGISTICA.ACCESOS.REPORTE_RESUMEN_STOCK_VALORIZADO_ALMACEN.TITLE}`, type: keyReportesLogistica.RESUMEN_STOCK_VALORIZADO_ALMACEN }
            },
            {
                path: `${MODULO_LOGISTICA.ACCESOS.REPORTE_KARDEX_UNIDADES_FISICAS.ROUTE}`, loadComponent: () => import('./features/report-stock-mensual-familia-kardex-unidades-fisicas-valorizado/report-stock-mensual-familia-kardex-unidades-fisicas-valorizado.component').then(c => c.ReportStockMensualFamiliaKardexUnidadesFisicasValorizadoComponent),
                data: { title: `${MODULO_LOGISTICA.ACCESOS.REPORTE_KARDEX_UNIDADES_FISICAS.TITLE}`, type: keyReportesLogistica.KARDEX_UNIDADES_FISICAS }
            },
            {
                path: `${MODULO_LOGISTICA.ACCESOS.REPORTE_GUIA_TRANSITO.ROUTE}`, loadComponent: () => import('./features/report-guias-remision-canjeadas-transito/report-guias-remision-canjeadas-transito.component').then(c => c.ReportGuiasRemisionCanjeadasTransitoComponent),
                data: { title: `${MODULO_LOGISTICA.ACCESOS.REPORTE_GUIA_TRANSITO.TITLE}`, type: keyReportesLogistica.GUIA_TRANSITO }
            }
        ]
    }
] as Routes