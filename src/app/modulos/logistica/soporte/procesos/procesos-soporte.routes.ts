import { Routes } from "@angular/router";
import { MODULO_LOGISTICA } from "modulos/logistica/accesos";
import { keyProcesosSoporte } from "./utils/constantes";

export default [
    {
        path: '', loadComponent: () => import('./features/main-procesos-soporte/main-procesos-soporte.component').then(c => c.MainProcesosSoporteComponent),
        data: { title: `${MODULO_LOGISTICA.ACCESOS.PROCESO_CALCULO_COSTO_PROMEDIO.TITLE}` },
        children: [
            {
                path: '', pathMatch: 'full', redirectTo: `${MODULO_LOGISTICA.ACCESOS.PROCESO_CALCULO_COSTO_PROMEDIO.ROUTE}`
            },
            {
                path: `${MODULO_LOGISTICA.ACCESOS.PROCESO_CALCULO_COSTO_PROMEDIO.ROUTE}`, loadComponent: () => import('./features/procesos-costos/procesos-costos.component').then(c => c.ProcesosCostosComponent),
                data: { title: `${MODULO_LOGISTICA.ACCESOS.PROCESO_CALCULO_COSTO_PROMEDIO.TITLE}`, type: keyProcesosSoporte.CALCULO_COSTO_PROMEDIO }
            },
            {
                path: `${MODULO_LOGISTICA.ACCESOS.PROCESO_ACTUALIZA_COSTO_VENTAS.ROUTE}`, loadComponent: () => import('./features/procesos-costos/procesos-costos.component').then(c => c.ProcesosCostosComponent),
                data: { title: `${MODULO_LOGISTICA.ACCESOS.PROCESO_ACTUALIZA_COSTO_VENTAS.TITLE}`, type: keyProcesosSoporte.ACTUALIZA_COSTO_VENTAS }
            },
            {
                path: `${MODULO_LOGISTICA.ACCESOS.PROCESO_AJUSTA_COSTOS_KARDEX.ROUTE}`, loadComponent: () => import('./features/procesos-costos/procesos-costos.component').then(c => c.ProcesosCostosComponent),
                data: { title: `${MODULO_LOGISTICA.ACCESOS.PROCESO_AJUSTA_COSTOS_KARDEX.TITLE}`, type: keyProcesosSoporte.AJUSTA_COSTOS_KARDEX }
            },
            {
                path: `${MODULO_LOGISTICA.ACCESOS.PROCESO_CAMBIA_FECHA_GUIA_KARDEX.ROUTE}`, loadComponent: () => import('./features/proceso-cambio-fecha-guia/proceso-cambio-fecha-guia.component').then(c => c.ProcesoCambioFechaGuiaComponent),
                data: { title: `${MODULO_LOGISTICA.ACCESOS.PROCESO_CAMBIA_FECHA_GUIA_KARDEX.TITLE}` }
            },
            {
                path: `${MODULO_LOGISTICA.ACCESOS.PROCESO_CALCULO_COSTO_REPOSICION.ROUTE}`, loadComponent: () => import('./features/procesos-costos/procesos-costos.component').then(c => c.ProcesosCostosComponent),
                data: { title: `${MODULO_LOGISTICA.ACCESOS.PROCESO_CALCULO_COSTO_REPOSICION.TITLE}`, type: keyProcesosSoporte.CALCULO_COSTO_REPOSICION }
            },
            {
                path: `${MODULO_LOGISTICA.ACCESOS.PROCESO_REPROCESA_SALDO_ETIQUETAS.ROUTE}`, loadComponent: () => import('./features/procesos-costos/procesos-costos.component').then(c => c.ProcesosCostosComponent),
                data: { title: `${MODULO_LOGISTICA.ACCESOS.PROCESO_REPROCESA_SALDO_ETIQUETAS.TITLE}`, type: keyProcesosSoporte.REPROCESA_SALDO_ETIQUETAS }
            }
        ]
    }
] as Routes