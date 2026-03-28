import { Routes } from '@angular/router';
import { MODULO_CONTABILIDAD } from '@contabilidad/accesos';
import { PAGES_BALANCE_COMPROBACION } from './utils/constantes';

export default [
    {
        path:'', loadComponent:() => import('./features/main-reportes-balance-comprobacion/main-reportes-balance-comprobacion.component'),
        data:{
            title:'Balance de comprobación'
        },
        children: [
        { 
            path: '',pathMatch: 'full',redirectTo: MODULO_CONTABILIDAD.ACCESOS.REPORTES_BALANCE_COMPROBACION_317.ROUTE
        },
        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_BALANCE_COMPROBACION_317.ROUTE, loadComponent:()=> import('./features/reportes-formato-generico/reportes-formato-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_BALANCE_COMPROBACION_317.TITLE,
                order:PAGES_BALANCE_COMPROBACION.FORMATO_317
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_BALANCE_COMPROBACION_ANUAL.ROUTE, loadComponent:()=> import('./features/reportes-formato-generico/reportes-formato-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_BALANCE_COMPROBACION_ANUAL.TITLE,
                order:PAGES_BALANCE_COMPROBACION.FORMATO_ANUAL
            }
        },

        {
            path:MODULO_CONTABILIDAD.ACCESOS.REPORTES_BALANCE_COMPROBACION_MENSUAL.ROUTE, loadComponent:()=> import('./features/reportes-formato-generico/reportes-formato-generico.component'), 
            data:{
                title:MODULO_CONTABILIDAD.ACCESOS.REPORTES_BALANCE_COMPROBACION_MENSUAL.TITLE,
                order:PAGES_BALANCE_COMPROBACION.FORMATO_MENSUAL
            }
        },

        ]
    }
] as Routes