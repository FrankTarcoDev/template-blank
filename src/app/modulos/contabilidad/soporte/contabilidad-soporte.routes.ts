import { Routes } from "@angular/router";
import { MODULO_CONTABILIDAD } from "@contabilidad/accesos";
import { PAGES_SOPORTE_CONTABILIDAD } from "./utils/constantes";


export default [
    {
        path:'', loadComponent:() => import('./features/main-contabilidad-soporte/main-contabilidad-soporte.component'),
        data:{
            title:'Soporte'
        },
        children: [
        { 
            path: '',pathMatch: 'full',redirectTo: MODULO_CONTABILIDAD.ACCESOS.SOPORTE_ASIENTO_VENTA.ROUTE
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_ASIENTO_VENTA.ROUTE, loadComponent:()=> import('./features/contabilidad-soporte-asiento-venta/contabilidad-soporte-asiento-venta.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_ASIENTO_VENTA.TITLE
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_ASIENTO_COSTO_VENTA.ROUTE, loadComponent:()=> import('./features/soporte-generico/soporte-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_ASIENTO_COSTO_VENTA.TITLE,
                order:PAGES_SOPORTE_CONTABILIDAD.ASIENTO_COSTO_VENTA
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_ESTADO_RESULTADOS.ROUTE, loadComponent:()=> import('@contabilidad-configuracion/ganancia-perdida-funcion/features/list-ganancia-perdida-funcion/list-ganancia-perdida-funcion.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_ESTADO_RESULTADOS.TITLE
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_SITUACION_FINANCIERA.ROUTE, loadComponent:()=> import('@contabilidad-configuracion/balance-general/features/list-balance-general/list-balance-general.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_SITUACION_FINANCIERA.TITLE
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_ASIENTO_COBRANZA_TIENDA.ROUTE, loadComponent:()=> import('./features/soporte-generico/soporte-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_ASIENTO_COBRANZA_TIENDA.TITLE,
                order:PAGES_SOPORTE_CONTABILIDAD.ASIENTO_PLANILLA_COBRANZA
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_ASIENTO_CAJA_TIENDA.ROUTE, loadComponent:()=> import('./features/soporte-generico/soporte-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_ASIENTO_CAJA_TIENDA.TITLE,
                order:PAGES_SOPORTE_CONTABILIDAD.ASIENTO_CAJA_TIENDA
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_TIPO_CAMBIO_VENTAS.ROUTE, loadComponent:()=> import('./features/soporte-generico/soporte-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_TIPO_CAMBIO_VENTAS.TITLE,
                order:PAGES_SOPORTE_CONTABILIDAD.TIPO_CAMBIO_VENTAS
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_REPROCESA_ASIENTO.ROUTE, loadComponent:()=> import('./features/soporte-generico/soporte-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_REPROCESA_ASIENTO.TITLE,
                order: PAGES_SOPORTE_CONTABILIDAD.REPROCESA_ASIENTO
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_REPROCESA_ASIENTO_TESORERIA.ROUTE, loadComponent:()=> import('./features/soporte-generico/soporte-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_REPROCESA_ASIENTO_TESORERIA.TITLE,
                order: PAGES_SOPORTE_CONTABILIDAD.REPROCESA_ASIENTO_TESORERIA
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_REPROCESA_ASIENTO_COMPRAS.ROUTE, loadComponent:()=> import('./features/soporte-generico/soporte-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_REPROCESA_ASIENTO_COMPRAS.TITLE,
                order: PAGES_SOPORTE_CONTABILIDAD.REPROCESA_ASIENTO_COMPRAS
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_REPROCESA_ASIENTO_CXC.ROUTE, loadComponent:()=> import('./features/soporte-generico/soporte-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_REPROCESA_ASIENTO_CXC.TITLE,
                order: PAGES_SOPORTE_CONTABILIDAD.REPROCESA_ASIENTO_CXC
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_ASIENTO_SALIDA_PRODUCCION.ROUTE, loadComponent:()=> import('./features/soporte-generico/soporte-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_ASIENTO_SALIDA_PRODUCCION.TITLE,
                order: PAGES_SOPORTE_CONTABILIDAD.GENERA_ASIENTO_SALIDA_PRODUCCION
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_ASIENTO_INGRESO_PRODUCCION.ROUTE, loadComponent:()=> import('./features/soporte-generico/soporte-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.SOPORTE_ASIENTO_INGRESO_PRODUCCION.TITLE,
                order: PAGES_SOPORTE_CONTABILIDAD.GENERA_ASIENTO_INGRESO_PRODUCCION
            }
        },
        ]
    }
] as Routes