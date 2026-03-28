import { Routes } from "@angular/router";
import { MODULO_LOGISTICA } from "./accesos";

export default [
    //REQ COMPRA
    {
        path: MODULO_LOGISTICA.ACCESOS.REQ_COMPRA.ROUTE,
        loadComponent: () => import('./requerimiento-compra/features/list-requerimiento-compra/list-requerimiento-compra.component').then(c => c.ListRequerimientoCompraComponent),
        data: { type: 'requerimiento-compra' }
    },
    {
        path: MODULO_LOGISTICA.ACCESOS.REQ_COMPRA_REGISTRO.ROUTE,
        loadComponent: () => import('./requerimiento-compra/features/register-requerimiento-compra/register-requerimiento-compra.component').then(c => c.RegisterRequerimientoCompraComponent)
    },
    {
        path: 'requerimiento-compra/modificar',
        loadComponent: () => import('./requerimiento-compra/features/register-requerimiento-compra/register-requerimiento-compra.component').then(c => c.RegisterRequerimientoCompraComponent)
    },

    //ORDEN COMPRA
    {
        path: MODULO_LOGISTICA.ACCESOS.ORDEN_COMPRA.ROUTE,
        loadComponent: () => import('./orden-compra/features/list-orden-compra/list-orden-compra.component').then(c => c.ListOrdenCompraComponent),
        data: { type: 'orden-compra' }
    },
    {
        path: MODULO_LOGISTICA.ACCESOS.ORDEN_COMPRA_REGISTRO.ROUTE,
        loadComponent: () => import('./orden-compra/features/register-orden-compra/register-orden-compra.component').then(c => c.RegisterOrdenCompraComponent)
    },
    {
        path: 'orden-compra/modificar',
        loadComponent: () => import('./orden-compra/features/register-orden-compra/register-orden-compra.component').then(c => c.RegisterOrdenCompraComponent)
    },

    //GUIAS INTERNAS
    {
        path: MODULO_LOGISTICA.ACCESOS.GUIA_INTERNA.ROUTE,
        loadComponent: () => import('./guia-interna-servicios-despacho/features/list-guia-interna-servicios-despacho/list-guia-interna-servicios-despacho.component').then(c => c.ListGuiaInternaServiciosDespachoComponent),
        data: { type: 'guia-interna' }
    },
    {
        path: MODULO_LOGISTICA.ACCESOS.GUIA_INTERNA_REGISTRO.ROUTE,
        loadComponent: () => import('./guia-interna-servicios-despacho/features/register-guia-interna/register-guia-interna.component').then(c => c.RegisterGuiaInternaComponent)
    },
    {
        path: MODULO_LOGISTICA.ACCESOS.GUIA_INTERNA_OC_REGISTRO.ROUTE,
        loadComponent: () => import('./guia-interna-servicios-despacho/features/register-guia-interna/register-guia-interna.component').then(c => c.RegisterGuiaInternaComponent)
    },
    {
        path: MODULO_LOGISTICA.ACCESOS.GUIA_INTERNA_INGRESO_CANJE_REGISTRO.ROUTE,
        loadComponent: () => import('./guia-interna-servicios-despacho/features/register-guia-interna/register-guia-interna.component').then(c => c.RegisterGuiaInternaComponent)
    },
    {
        path: MODULO_LOGISTICA.ACCESOS.GUIA_INTERNA_DEVOLUCION_REGISTRO.ROUTE,
        loadComponent: () => import('./guia-interna-servicios-despacho/features/register-guia-interna/register-guia-interna.component').then(c => c.RegisterGuiaInternaComponent)
    },

    //GUIAS INTERNAS POR SERVICIO
    {
        path: MODULO_LOGISTICA.ACCESOS.GUIA_INTERNA_SERVICIOS.ROUTE,
        loadComponent: () => import('./guia-interna-servicios-despacho/features/list-guia-interna-servicios-despacho/list-guia-interna-servicios-despacho.component').then(c => c.ListGuiaInternaServiciosDespachoComponent),
        data: { type: 'guia-interna-servicios' }
    },
    {
        path: MODULO_LOGISTICA.ACCESOS.GUIA_INTERNA_SERVICIOS_REGISTRO.ROUTE,
        loadComponent: () => import('./guia-interna-servicios-despacho/features/register-guia-interna/register-guia-interna.component').then(c => c.RegisterGuiaInternaComponent)
    },

    //GUIAS DESPACHO
    {
        path: MODULO_LOGISTICA.ACCESOS.GUIA_DESPACHO.ROUTE,
        loadComponent: () => import('./guia-interna-servicios-despacho/features/list-guia-interna-servicios-despacho/list-guia-interna-servicios-despacho.component').then(c => c.ListGuiaInternaServiciosDespachoComponent),
        data: { type: 'guia-despacho' }
    },
    {
        path: MODULO_LOGISTICA.ACCESOS.GUIA_DESPACHO_REGISTRO.ROUTE,
        loadComponent: () => import('./guia-interna-servicios-despacho/features/register-guia-despacho/register-guia-despacho.component').then(c => c.RegisterGuiaDespachoComponent)
    },
    {
        path: MODULO_LOGISTICA.ACCESOS.GUIA_DESPACHO_OP_REGISTRO.ROUTE,
        loadComponent: () => import('./guia-interna-servicios-despacho/features/register-guia-despacho/register-guia-despacho.component').then(c => c.RegisterGuiaDespachoComponent)
    },

    //GUIA REMISION INGRESO
    {
        path: MODULO_LOGISTICA.ACCESOS.GUIA_REMISION_INGRESO.ROUTE,
        loadComponent: () => import('../comercial/guia-remision/features/list-guia-remision/list-guia-remision.component').then(c => c.ListGuiaRemisionComponent),
        data: { type: 'guia-remision-ingreso' }
    },
    {
        path: MODULO_LOGISTICA.ACCESOS.GUIA_REMISION_INGRESO_REGISTRO.ROUTE,
        loadComponent: () => import('../comercial/guia-remision/features/register-guia-remision-ingreso/register-guia-remision-ingreso.component').then(c => c.RegisterGuiaRemisionIngresoComponent)
    },

    //TOMA DE INVENTARIO
    {
        path: MODULO_LOGISTICA.ACCESOS.INVENTARIO_APERTURA.ROUTE,
        loadComponent: () => import('./toma-inventario/features/list-toma-inventario/list-toma-inventario.component').then(c => c.ListTomaInventarioComponent),
        data: { type: 'inventario-apertura' }
    },
    {
        path: MODULO_LOGISTICA.ACCESOS.INVENTARIO_MENSUAL.ROUTE,
        loadComponent: () => import('./toma-inventario/features/list-toma-inventario/list-toma-inventario.component').then(c => c.ListTomaInventarioComponent),
        data: { type: 'inventario-mensual' }
    },
    {
        path: MODULO_LOGISTICA.ACCESOS.INVENTARIO_APERTURA_REGISTRO.ROUTE,
        loadComponent: () => import('./toma-inventario/features/register-toma-inventario/register-toma-inventario.component').then(c => c.RegisterTomaInventarioComponent)
    },
    {
        path: 'toma-inventario/inventario-apertura/modificar',
        loadComponent: () => import('./toma-inventario/features/register-toma-inventario/register-toma-inventario.component').then(c => c.RegisterTomaInventarioComponent)
    },
    {
        path: MODULO_LOGISTICA.ACCESOS.INVENTARIO_MENSUAL_REGISTRO.ROUTE,
        loadComponent: () => import('./toma-inventario/features/register-toma-inventario/register-toma-inventario.component').then(c => c.RegisterTomaInventarioComponent)
    },
    {
        path: 'toma-inventario/inventario-mensual/modificar',
        loadComponent: () => import('./toma-inventario/features/register-toma-inventario/register-toma-inventario.component').then(c => c.RegisterTomaInventarioComponent)
    },

    //REPORTES
    {
        path: MODULO_LOGISTICA.ACCESOS.REPORTES.ROUTE,
        loadChildren: () => import('./reportes/reportes-logistica.routes').then(c => c.default)
    },

    //SOPORTE - PROCESOS
    {
        path: MODULO_LOGISTICA.ACCESOS.PROCESOS.ROUTE,
        loadChildren: () => import('./soporte/procesos/procesos-soporte.routes').then(c => c.default)
    },
    {
        path: MODULO_LOGISTICA.ACCESOS.ACTUALIZACION_MANUAL_COSTOS.ROUTE,
        loadComponent: () => import('./soporte/actualizacion-manual-costos/features/actualizacion-manual-costos.component').then(c => c.ActualizacionManualCostosComponent)
    }
] as Routes