import { Routes } from "@angular/router";
import { MODULO_CONTABILIDAD } from "./accesos";

export default [
    { path: MODULO_CONTABILIDAD.ACCESOS.CONFIGURACION.ROUTE, 
        loadChildren: () => import('./configuracion/contabilidad-configuracion.routes') 
    },
    {
        path: MODULO_CONTABILIDAD.ACCESOS.MANTENER_ASIENTO_REGISTRO.ROUTE,
        loadComponent: () => import('./mantener-asiento/features/list-mantener-asiento/list-mantener-asiento.component'),
        data: { tipo: 'registro' }
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.MANTENER_ASIENTO_APERTURA.ROUTE,
        loadComponent: () => import('./mantener-asiento/features/list-asiento-apertura/list-asiento-apertura.component'),
        data: { tipo: 'apertura' }
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.MANTENER_ASIENTO_REGISTRO_NUEVO.ROUTE,
        loadComponent: () => import('./mantener-asiento/features/register-mantener-asiento/register-mantener-asiento.component'),
    },

    {
        path: `${MODULO_CONTABILIDAD.ACCESOS.MANTENER_ASIENTO_REGISTRO_NUEVO.ROUTE}/modificar/:planilla`,
        loadComponent: () => import('./mantener-asiento/features/register-mantener-asiento/register-mantener-asiento.component'),
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.MANTENER_ASIENTO_CONSULTA.ROUTE,
        loadComponent: () => import('./mantener-asiento/features/list-mantener-asiento/list-mantener-asiento.component'),
        data: { tipo: 'consulta' }
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.REGISTRO_COMPRAS.ROUTE,
        loadComponent: () => import('./registro-compras/features/list-registro-compras/list-registro-compras.component')
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.REGISTRO_COMPRAS_REGISTRO.ROUTE,
        loadComponent: () => import('./registro-compras/features/register-registro-compras/register-registro-compras.component')
    },

    {
        path: `${MODULO_CONTABILIDAD.ACCESOS.REGISTRO_COMPRAS_REGISTRO.ROUTE}/modificar/:numint`,
        loadComponent: () => import('./registro-compras/features/register-registro-compras/register-registro-compras.component')
    },

    {
        path: `${MODULO_CONTABILIDAD.ACCESOS.REGISTRO_COMPRAS_REGISTRO.ROUTE}/contabilizar/:numint`,
        loadComponent: () => import('./registro-compras/features/cont-registro-compras/cont-registro-compras.component')
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.CAJA_CHICA.ROUTE,
        loadComponent: () => import('./caja-chica/features/list-caja-chica/list-caja-chica.component')
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.CAJA_CHICA_REGISTRO.ROUTE,
        loadComponent: () => import('./caja-chica/features/register-caja-chica/register-caja-chica.component')
    },

    {
        path: `${MODULO_CONTABILIDAD.ACCESOS.CAJA_CHICA_REGISTRO.ROUTE}/modificar/:numint`,
        loadComponent: () => import('./caja-chica/features/register-caja-chica/register-caja-chica.component')
    },

    {
        path: `${MODULO_CONTABILIDAD.ACCESOS.CAJA_CHICA_REGISTRO.ROUTE}/contabilizar/:numint`,
        loadComponent: () => import('./caja-chica/features/cont-caja-chica/cont-caja-chica.component')
    },

    {
        path: `${MODULO_CONTABILIDAD.ACCESOS.CONCILIACION_BANCARIA.ROUTE}`,
        loadComponent: () => import('./conciliacion-bancaria/features/main-conciliacion-bancaria/main-conciliacion-bancaria.component')
    },

    {
        path: `${MODULO_CONTABILIDAD.ACCESOS.CORRIGE_ASIENTOS.ROUTE}`,
        loadComponent: () => import('./corrige-datos-asiento/features/list-corrige-datos-asiento/list-corrige-datos-asiento.component')
    },

    { path: MODULO_CONTABILIDAD.ACCESOS.DIFERENCIA_CAMBIO.ROUTE, 
        loadChildren: () => import('./ajuste-diferencia-cambio/ajuste-diferencia-cambio-routes') 
    },

    { path: MODULO_CONTABILIDAD.ACCESOS.DOLARIZACION.ROUTE, 
        loadChildren: () => import('./ajuste-dolarizacion/ajuste-dolarizacion-routes') 
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.ASIENTO_CIERRE_ESTANDAR.ROUTE,
        loadComponent: () => import('./asiento-cierre/features/main-asiento-cierre-estandar/main-asiento-cierre-estandar.component')
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.ASIENTO_CIERRE_PERSONALIZADO.ROUTE,
        loadComponent: () => import('./asiento-cierre/features/main-asiento-cierre-personalizado/main-asiento-cierre-personalizado.component')
    },

    { path: MODULO_CONTABILIDAD.ACCESOS.RETENCIONES.ROUTE, 
        loadChildren: () => import('./retencion/contabilidad-retencion.routes') 
    },

    { path: MODULO_CONTABILIDAD.ACCESOS.PROVISION_OBLIGACIONES.ROUTE, 
        loadComponent: () => import('./provision-obligaciones/features/list-provision-obligaciones/list-provision-obligaciones.component') 
    },

    { path: `${MODULO_CONTABILIDAD.ACCESOS.PROVISION_OBLIGACIONES.ROUTE}/nuevo`, 
        loadComponent: () => import('./provision-obligaciones/features/register-provision-obligaciones/register-provision-obligaciones.component') 
    },

    { path: `${MODULO_CONTABILIDAD.ACCESOS.PROVISION_OBLIGACIONES.ROUTE}/modificar/:planilla`, 
        loadComponent: () => import('./provision-obligaciones/features/register-provision-obligaciones/register-provision-obligaciones.component') 
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.CONSULTAS_CENTRO_COSTO.ROUTE,
        loadComponent: () => import('./consultas/features/list-consulta-centro-costo/list-consulta-centro-costo.component')
    },

    {
        path: MODULO_CONTABILIDAD.ACCESOS.CONSULTAS_CUENTAS.ROUTE,
        loadComponent: () => import('./consultas/features/list-consulta-cuenta/list-consulta-cuenta.component')
    },
    
    {
        path: MODULO_CONTABILIDAD.ACCESOS.CONSULTAS_LIBRO.ROUTE,
        loadComponent: () => import('./consultas/features/list-consulta-libro/list-consulta-libro.component')
    },

    { path: MODULO_CONTABILIDAD.ACCESOS.REPORTES.ROUTE, 
        loadChildren: () => import('./reportes/reportes-contabilidad.routes') 
    },

    { path: MODULO_CONTABILIDAD.ACCESOS.SOPORTE.ROUTE, 
        loadChildren: () => import('./soporte/contabilidad-soporte.routes') 
    },
    
] as Routes